import { randomUUID } from "node:crypto";
import { get, list, put } from "@vercel/blob";

const PREFIX = "reviews/";
const PAGE_SIZE = 30;

function normalizeText(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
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
          const saved = await get(blob.pathname, {
            access: "private",
            useCache: false,
          });
          if (!saved?.stream) return null;
          return await new Response(saved.stream).json();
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
  // Honeypot field for basic automated-spam filtering; respond normally without saving.
  if (normalizeText(body.website, 200)) {
    return response.status(201).json({ ok: true });
  }

  const displayName = normalizeText(body.displayName, 80);
  const tripDetails = normalizeText(body.tripDetails, 180);
  const reviewText = normalizeText(body.reviewText, 1500);
  const rating = Number(body.rating);

  if (displayName.length < 2) {
    return response.status(400).json({ error: "Please enter a name with at least 2 characters." });
  }
  if (tripDetails.length < 3) {
    return response.status(400).json({ error: "Please add a few details about your trip." });
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return response.status(400).json({ error: "Choose a star rating from 1 to 5." });
  }
  if (reviewText.length < 10) {
    return response.status(400).json({ error: "Please write at least 10 characters for your review." });
  }

  const review = {
    id: randomUUID(),
    displayName,
    tripDetails,
    rating,
    reviewText,
    createdAt: new Date().toISOString(),
  };

  try {
    await put(`${PREFIX}${Date.now()}-${review.id}.json`, JSON.stringify(review), {
      access: "private",
      addRandomSuffix: false,
      contentType: "application/json",
    });
    return response.status(201).json({ review });
  } catch (error) {
    console.error("Review save failed", error);
    return response.status(500).json({ error: "Could not save your review. Please try again." });
  }
}
