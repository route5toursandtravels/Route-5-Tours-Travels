import { useEffect, useState, type FormEvent } from "react";
import { Send, Star } from "lucide-react";

type Review = {
  id: string;
  displayName: string;
  tripDetails: string;
  rating: number;
  reviewText: string;
  createdAt: string;
};

type ReviewPage = {
  reviews: Review[];
  cursor: string | null;
  hasMore: boolean;
  hasSubmitted?: boolean;
};

const OWNER_KEY_STORAGE = "route5-review-browser-owner";
const SUBMITTED_STORAGE = "route5-review-submitted";
const inputClass =
  "w-full rounded-xl border border-navy-900/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-saffron-500 focus:ring-2 focus:ring-saffron-500/30";

function readOrCreateOwnerKey(): string {
  if (typeof window === "undefined") return "";
  try {
    const existing = window.localStorage.getItem(OWNER_KEY_STORAGE);
    if (existing && /^[0-9a-f]{64}$/i.test(existing)) return existing;
  } catch {
    // A session-only key can still identify this browser until it is closed.
  }

  const bytes = new Uint8Array(32);
  window.crypto.getRandomValues(bytes);
  const created = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  try {
    window.localStorage.setItem(OWNER_KEY_STORAGE, created);
  } catch {
    // Review submission is still checked by the server for this session key.
  }
  return created;
}

function readSubmittedFlag(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(SUBMITTED_STORAGE) === "true";
  } catch {
    return false;
  }
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          size={17}
          aria-hidden="true"
          className={index < rating ? "text-amber-500" : "text-navy-900/20"}
          fill={index < rating ? "currentColor" : "none"}
        />
      ))}
      <span className="ml-1 text-sm font-semibold text-navy-900">{rating}/5</span>
    </div>
  );
}

function RatingPicker({ value, onChange, label }: { value: number; onChange: (value: number) => void; label: string }) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-navy-900">{label}</legend>
      <div className="mt-2 flex items-center gap-1" role="radiogroup" aria-label={label}>
        {[1, 2, 3, 4, 5].map((starValue) => (
          <button
            key={starValue}
            type="button"
            role="radio"
            aria-checked={value === starValue}
            aria-label={`${starValue} ${starValue === 1 ? "star" : "stars"}`}
            onClick={() => onChange(starValue)}
            className="rounded-md p-1 text-amber-500 outline-none focus:ring-2 focus:ring-saffron-500"
          >
            <Star size={27} fill={value >= starValue ? "currentColor" : "none"} />
          </button>
        ))}
        <span className="ml-2 text-sm font-semibold text-navy-900">{value}/5</span>
      </div>
    </fieldset>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h4 className="font-semibold text-navy-900">{review.displayName}</h4>
          <p className="mt-1 text-sm text-navy-800/65">{review.tripDetails}</p>
        </div>
        <time className="text-xs text-navy-800/50" dateTime={review.createdAt}>
          {new Date(review.createdAt).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </time>
      </div>
      <div className="mt-3"><StarRating rating={review.rating} /></div>
      <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-navy-800/80">
        {review.reviewText}
      </p>
    </article>
  );
}

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(readSubmittedFlag);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [tripDetails, setTripDetails] = useState("");
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [website, setWebsite] = useState("");
  const [ownerKey] = useState(readOrCreateOwnerKey);

  function markSubmitted() {
    setHasSubmitted(true);
    try {
      window.localStorage.setItem(SUBMITTED_STORAGE, "true");
    } catch {
      // The API still enforces the browser key if local storage is unavailable.
    }
  }

  async function loadPage(nextCursor: string | null = null) {
    setLoadError("");
    if (nextCursor) setLoadingMore(true);
    else setLoading(true);

    try {
      const parameters = new URLSearchParams();
      if (nextCursor) parameters.set("cursor", nextCursor);
      else if (ownerKey) parameters.set("ownerKey", ownerKey);
      const query = parameters.size ? `?${parameters.toString()}` : "";
      const response = await fetch(`/api/reviews${query}`, { headers: { Accept: "application/json" } });
      const data = (await response.json()) as ReviewPage & { error?: string };
      if (!response.ok) throw new Error(data.error || "Could not load reviews.");
      setReviews((current) => nextCursor ? [...current, ...data.reviews] : data.reviews);
      setCursor(data.cursor);
      setHasMore(data.hasMore);
      if (!nextCursor && data.hasSubmitted) markSubmitted();
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Could not load reviews right now.");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }

  useEffect(() => {
    void loadPage();
  }, []);

  async function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setSubmitError("");
    setSubmitMessage("");

    try {
      if (!ownerKey) throw new Error("This browser could not establish a review profile. Please use a modern browser and try again.");
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ displayName, tripDetails, rating, reviewText, website, ownerKey }),
      });
      const data = (await response.json()) as { review?: Review; error?: string };
      if (response.status === 409) {
        markSubmitted();
        setSubmitMessage(data.error || "This browser profile has already submitted a review.");
        return;
      }
      if (!response.ok) throw new Error(data.error || "Could not save your review.");

      if (data.review) setReviews((current) => [data.review!, ...current]);
      markSubmitted();
      setSubmitMessage("Thank you—your review is posted and will remain visible to other visitors.");
      setDisplayName("");
      setTripDetails("");
      setRating(5);
      setReviewText("");
      setWebsite("");
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Could not save your review. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="reviews" className="bg-[#faf8f3] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-saffron-600">Guest Reviews</p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-navy-900 sm:text-4xl lg:text-5xl">
            Share Your Trip Experience
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-navy-800/70 sm:text-base">
            Rate your journey and tell other travellers about your trip. Reviews are published publicly after submission.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:items-start">
          {hasSubmitted ? (
            <div className="rounded-3xl border border-navy-900/10 bg-white p-6 shadow-xl sm:p-8" role="status">
              <h3 className="font-display text-2xl font-bold text-navy-900">Review already submitted</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-800/70">
                One review is allowed from this browser profile. Published reviews stay visible to other visitors and cannot be edited or deleted.
              </p>
              {submitMessage && <p className="mt-4 text-sm font-medium text-green-800">{submitMessage}</p>}
            </div>
          ) : (
            <form onSubmit={submitReview} className="rounded-3xl border border-navy-900/10 bg-white p-6 shadow-xl sm:p-8">
              <h3 className="font-display text-2xl font-bold text-navy-900">Write a review</h3>
              <p className="mt-2 text-sm text-navy-800/65">
                Your name, rating, trip details, and review will be visible to visitors. You can submit once from this browser profile; reviews are permanent and cannot be changed or removed.
              </p>

              <label className="mt-6 block text-sm font-semibold text-navy-900" htmlFor="review-name">
                Your name
                <input
                  id="review-name"
                  className={`${inputClass} mt-2`}
                  value={displayName}
                  onChange={(event) => setDisplayName(event.target.value)}
                  autoComplete="name"
                  maxLength={80}
                  minLength={2}
                  required
                />
              </label>

              <label className="mt-4 block text-sm font-semibold text-navy-900" htmlFor="review-trip">
                Trip details (destination or route)
                <input
                  id="review-trip"
                  className={`${inputClass} mt-2`}
                  value={tripDetails}
                  onChange={(event) => setTripDetails(event.target.value)}
                  placeholder="For example: Mangaluru to Coorg, 3 days"
                  maxLength={180}
                  minLength={3}
                  required
                />
              </label>

              <div className="mt-5"><RatingPicker value={rating} onChange={setRating} label="Your rating" /></div>

              <label className="mt-5 block text-sm font-semibold text-navy-900" htmlFor="review-text">
                Your review
                <textarea
                  id="review-text"
                  className={`${inputClass} mt-2`}
                  value={reviewText}
                  onChange={(event) => setReviewText(event.target.value)}
                  placeholder="What did you enjoy about the journey?"
                  maxLength={1500}
                  minLength={10}
                  rows={5}
                  required
                />
              </label>
              <div className="mt-1 text-right text-xs text-navy-800/50">{reviewText.length}/1500</div>

              <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="review-website">Leave this field empty</label>
                <input
                  id="review-website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(event) => setWebsite(event.target.value)}
                />
              </div>

              {submitError && <p className="mt-4 text-sm font-medium text-red-700" role="alert">{submitError}</p>}

              <button
                type="submit"
                disabled={submitting || loading}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy-900 py-4 font-semibold text-white transition hover:bg-saffron-500 hover:text-navy-950 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Posting…" : "Post Review"} <Send size={18} />
              </button>
            </form>
          )}

          <div>
            <h3 className="font-display text-2xl font-bold text-navy-900">Traveller experiences</h3>
            {loading && <p className="mt-5 text-sm text-navy-800/65">Loading reviews…</p>}
            {loadError && (
              <div className="mt-5 rounded-2xl border border-red-200 bg-white p-5 text-sm text-red-800" role="alert">
                <p>{loadError}</p>
                <button type="button" onClick={() => void loadPage()} className="mt-3 font-semibold underline">Try again</button>
              </div>
            )}
            {!loading && !loadError && reviews.length === 0 && (
              <p className="mt-5 rounded-2xl border border-navy-900/10 bg-white p-5 text-sm text-navy-800/65">
                No reviews yet. Be the first traveller to share an experience.
              </p>
            )}

            <div className="mt-5 space-y-4">
              {reviews.map((review) => <ReviewCard key={review.id} review={review} />)}
            </div>

            {hasMore && cursor && (
              <button
                type="button"
                disabled={loadingMore}
                onClick={() => void loadPage(cursor)}
                className="mt-5 rounded-full border border-navy-900/20 px-5 py-3 text-sm font-semibold text-navy-900 transition hover:bg-navy-900 hover:text-white disabled:opacity-60"
              >
                {loadingMore ? "Loading…" : "Load older reviews"}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
