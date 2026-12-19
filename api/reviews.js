import { createHash, randomUUID } from "node:crypto";
import { get, list, put } from "@vercel/blob";

const PREFIX = "reviews/";
const PAGE_SIZE = 30;
const SCAN_PAGE_SIZE = 100;
const OWNER_KEY_PATTERN = /^[0-9a-f]{64}$/i;

function normalizeText(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function hashOwnerKey(ownerKey) {
  return createHash("sha256").update(ownerKey).digest("hex");
}

function publicReview(review) {
  if (!review) return null;
  const { ownerHash: _ownerHash, ...visible } = review;
  return visible;
}

async function loadBlob(pathname) {
  const saved = await get(pathname, { access: "private", useCache: false });
  if (!saved?.stream) return null;
  return {
    pathname,
    blob: saved.blob,
    review: await new Response(saved.stream).json(),
  };
}

async function hasReviewForOwner(ownerHash) {
  // New reviews use a deterministic per-browser path, which also prevents two
  // simultaneous requests from creating two reviews for the same profile.
  const canonical = await loadBlob(`${PREFIX}by-owner-${ownerHash}.json`);
  if (canonical) return true;

  // Look through older records created before deterministic owner paths existed.
  let cursor;
  do {
    const page = await list({ prefix: PREFIX, limit: SCAN_PAGE_SIZE, cursor });
    for (const blob of page.blobs) {
      const saved = await loadBlob(blob.pathname);
      if (saved?.review?.ownerHash === ownerHash) return true;
    }
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);

  return false;
}

function validateReviewFields(body) {
  const displayName = normalizeText(body.displayName, 80);
  const tripDetails = normalizeText(body.tripDetails, 180);
  const reviewText = normalizeText(body.reviewText, 1500);
  const rating = Number(body.rating);

  if (displayName.length < 2) return { error: "Please enter a name with at least 2 characters." };
  if (tripDetails.length < 3) return { error: "Please add a few details about your trip." };
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return { error: "Choose a star rating from 1 to 5." };
  }
  if (reviewText.length < 10) {
    return { error: "Please write at least 10 characters for your review." };
  }
  return { fields: { displayName, tripDetails, rating, reviewText } };
}

export default async function handler(request, response) {
  response.setHeader("Cache-Control", "no-store, max-age=0");

  if (request.method === "GET") {
    try {
      const rawCursor = request.query?.cursor;
      const cursor = typeof rawCursor === "string" ? rawCursor : undefined;
      const page = await list({ prefix: PREFIX, limit: PAGE_SIZE, cursor });
      const reviews = await Promise.all(
        page.blobs.map(async (blob) => {
          const saved = await loadBlob(blob.pathname);
          return publicReview(saved?.review);
        }),
      );

      reviews.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      const rawOwnerKey = request.query?.ownerKey;
      const ownerKey = typeof rawOwnerKey === "string" ? rawOwnerKey : "";
      const hasSubmitted = !cursor && OWNER_KEY_PATTERN.test(ownerKey)
        ? await hasReviewForOwner(hashOwnerKey(ownerKey))
        : undefined;

      return response.status(200).json({
        reviews: reviews.filter(Boolean),
        cursor: page.hasMore ? page.cursor ?? null : null,
        hasMore: page.hasMore,
        ...(hasSubmitted === undefined ? {} : { hasSubmitted }),
      });
    } catch (error) {
      console.error("Review list failed", error);
      return response.status(500).json({ error: "Could not load reviews right now." });
    }
  }

  if (request.method !== "POST") {
    response.setHeader("Allow", "GET, POST");
    return response.status(405).json({ error: "Method not allowed." });
  }

  const origin = request.headers.origin;
  const host = request.headers.host;
  if (origin && host) {
    try {
      if (new URL(origin).host.toLowerCase() !== host.toLowerCase()) {
        return response.status(403).json({ error: "Review submissions must come from this site." });
      }
    } catch {
      return response.status(403).json({ error: "Invalid request origin." });
    }
  }

  const body = request.body && typeof request.body === "object" ? request.body : {};
  if (body.action) {
    return response.status(403).json({ error: "Published reviews cannot be edited or deleted." });
  }

  if (normalizeText(body.website, 200)) {
    return response.status(201).json({ ok: true });
  }

  const ownerKey = normalizeText(body.ownerKey, 128);
  if (!OWNER_KEY_PATTERN.test(ownerKey)) {
    return response.status(400).json({ error: "Could not identify this browser. Please reload and try again." });
  }

  const validation = validateReviewFields(body);
  if (validation.error) return response.status(400).json({ error: validation.error });

  const ownerHash = hashOwnerKey(ownerKey);
  try {
    if (await hasReviewForOwner(ownerHash)) {
      return response.status(409).json({ error: "This browser profile has already submitted its one review." });
    }

    const review = {
      id: randomUUID(),
      ...validation.fields,
      createdAt: new Date().toISOString(),
      ownerHash,
    };
    const pathname = `${PREFIX}by-owner-${ownerHash}.json`;

    try {
      await put(pathname, JSON.stringify(review), {
        access: "private",
        addRandomSuffix: false,
        allowOverwrite: false,
        contentType: "application/json",
      });
    } catch (saveError) {
      // A concurrent request from the same browser profile may have won the
      // unique-path write after the duplicate check.
      if (await loadBlob(pathname)) {
        return response.status(409).json({ error: "This browser profile has already submitted its one review." });
      }
      throw saveError;
    }

    return response.status(201).json({ review: publicReview(review) });
  } catch (error) {
    console.error("Review save failed", error);
    return response.status(500).json({ error: "Could not save your review. Please try again." });
  }
}
