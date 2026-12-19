import { createHash, randomUUID, timingSafeEqual } from "node:crypto";
import { del, get, list, put } from "@vercel/blob";

const PREFIX = "reviews/";
const PAGE_SIZE = 30;
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const OWNER_KEY_PATTERN = /^[0-9a-f]{64}$/i;

function normalizeText(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function publicReview(review) {
  if (!review) return null;
  const { ownerHash: _ownerHash, managementHash: _managementHash, ...visible } = review;
  return visible;
}

function hashOwnerKey(ownerKey) {
  return createHash("sha256").update(ownerKey).digest();
}

function ownerKeyMatches(storedHash, ownerKey) {
  if (typeof storedHash !== "string" || !OWNER_KEY_PATTERN.test(ownerKey)) return false;
  try {
    const expected = Buffer.from(storedHash, "hex");
    const supplied = hashOwnerKey(ownerKey);
    return expected.length === supplied.length && timingSafeEqual(expected, supplied);
  } catch {
    return false;
  }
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

async function findReviewRecord(id) {
  const direct = await loadBlob(`${PREFIX}${id}.json`);
  if (direct) return direct;

  // Also recognize records created by the original review API.
  let cursor;
  do {
    const page = await list({ prefix: PREFIX, limit: 100, cursor });
    const match = page.blobs.find((blob) => blob.pathname.endsWith(`-${id}.json`));
    if (match) return await loadBlob(match.pathname);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return null;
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

async function handleManagement(body, response) {
  const action = body.action;
  const id = normalizeText(body.id, 36);
  const ownerKey = normalizeText(body.ownerKey, 128);
  if (!UUID_PATTERN.test(id) || !OWNER_KEY_PATTERN.test(ownerKey)) {
    return response.status(400).json({ error: "Invalid review request." });
  }

  try {
    const record = await findReviewRecord(id);
    if (!record || !ownerKeyMatches(record.review.ownerHash, ownerKey)) {
      return response.status(403).json({ error: "This browser is not the owner of that review." });
    }

    if (action === "authorize") {
      return response.status(200).json({ review: publicReview(record.review) });
    }

    if (action === "delete") {
      await del(record.pathname, { ifMatch: record.blob.etag });
      return response.status(200).json({ deleted: true, id });
    }

    if (action === "update") {
      const validation = validateReviewFields(body);
      if (validation.error) return response.status(400).json({ error: validation.error });

      const updated = {
        ...record.review,
        ...validation.fields,
        updatedAt: new Date().toISOString(),
      };
      await put(record.pathname, JSON.stringify(updated), {
        access: "private",
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: "application/json",
        ifMatch: record.blob.etag,
      });
      return response.status(200).json({ review: publicReview(updated) });
    }

    return response.status(400).json({ error: "Unknown review action." });
  } catch (error) {
    console.error("Review management failed", error);
    return response.status(500).json({ error: "Could not manage this review right now." });
  }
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
      return response.status(200).json({
        reviews: reviews.filter(Boolean),
        cursor: page.hasMore ? page.cursor ?? null : null,
        hasMore: page.hasMore,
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
  if (["authorize", "update", "delete"].includes(body.action)) {
    return handleManagement(body, response);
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

  const id = randomUUID();
  const review = {
    id,
    ...validation.fields,
    createdAt: new Date().toISOString(),
    ownerHash: hashOwnerKey(ownerKey).toString("hex"),
  };

  try {
    await put(`${PREFIX}${id}.json`, JSON.stringify(review), {
      access: "private",
      addRandomSuffix: false,
      contentType: "application/json",
    });
    return response.status(201).json({ review: publicReview(review) });
  } catch (error) {
    console.error("Review save failed", error);
    return response.status(500).json({ error: "Could not save your review. Please try again." });
  }
}
