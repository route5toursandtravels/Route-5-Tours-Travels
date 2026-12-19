import { useEffect, useState, type FormEvent } from "react";
import { Copy, Send, Star, Trash2 } from "lucide-react";

type Review = {
  id: string;
  displayName: string;
  tripDetails: string;
  rating: number;
  reviewText: string;
  createdAt: string;
  updatedAt?: string;
};

type ReviewPage = {
  reviews: Review[];
  cursor: string | null;
  hasMore: boolean;
};

type ReviewFields = Pick<Review, "displayName" | "tripDetails" | "rating" | "reviewText">;
type ReviewCodes = Record<string, string>;

const CODE_STORAGE_KEY = "route5-review-management-codes";
const inputClass =
  "w-full rounded-xl border border-navy-900/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-saffron-500 focus:ring-2 focus:ring-saffron-500/30";

function readSavedCodes(): ReviewCodes {
  if (typeof window === "undefined") return {};
  try {
    const parsed = JSON.parse(window.localStorage.getItem(CODE_STORAGE_KEY) || "{}");
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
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

function ReviewCard({
  review,
  managementCode,
  onCodeSaved,
  onUpdated,
  onDeleted,
}: {
  review: Review;
  managementCode?: string;
  onCodeSaved: (id: string, code: string) => void;
  onUpdated: (review: Review) => void;
  onDeleted: (id: string) => void;
}) {
  const [codeInput, setCodeInput] = useState(managementCode || "");
  const [unlocked, setUnlocked] = useState(Boolean(managementCode));
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<ReviewFields>({
    displayName: review.displayName,
    tripDetails: review.tripDetails,
    rating: review.rating,
    reviewText: review.reviewText,
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function sendManagement(action: string, fields: Record<string, unknown> = {}) {
    const response = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ action, id: review.id, managementCode: codeInput, ...fields }),
    });
    const data = (await response.json()) as { review?: Review; error?: string };
    if (!response.ok) throw new Error(data.error || "Could not manage this review.");
    return data;
  }

  async function unlockReview() {
    setBusy(true);
    setError("");
    try {
      await sendManagement("authorize");
      setUnlocked(true);
      onCodeSaved(review.id, codeInput.trim());
    } catch (unlockError) {
      setError(unlockError instanceof Error ? unlockError.message : "Could not unlock this review.");
    } finally {
      setBusy(false);
    }
  }

  async function saveEdit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const data = await sendManagement("update", draft);
      if (data.review) onUpdated(data.review);
      setEditing(false);
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Could not save changes.");
    } finally {
      setBusy(false);
    }
  }

  async function deleteReview() {
    if (!window.confirm("Permanently delete this review? This cannot be undone.")) return;
    setBusy(true);
    setError("");
    try {
      await sendManagement("delete");
      onDeleted(review.id);
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Could not delete this review.");
      setBusy(false);
    }
  }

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
      {editing ? (
        <form onSubmit={saveEdit} className="mt-5 space-y-4 rounded-xl bg-[#faf8f3] p-4">
          <h5 className="font-semibold text-navy-900">Edit your review</h5>
          <label className="block text-sm font-medium text-navy-900" htmlFor={`edit-name-${review.id}`}>
            Your name
            <input
              id={`edit-name-${review.id}`}
              className={`${inputClass} mt-1`}
              value={draft.displayName}
              onChange={(event) => setDraft({ ...draft, displayName: event.target.value })}
              maxLength={80}
              minLength={2}
              required
            />
          </label>
          <label className="block text-sm font-medium text-navy-900" htmlFor={`edit-trip-${review.id}`}>
            Trip details
            <input
              id={`edit-trip-${review.id}`}
              className={`${inputClass} mt-1`}
              value={draft.tripDetails}
              onChange={(event) => setDraft({ ...draft, tripDetails: event.target.value })}
              maxLength={180}
              minLength={3}
              required
            />
          </label>
          <RatingPicker value={draft.rating} onChange={(next) => setDraft({ ...draft, rating: next })} label="Update rating" />
          <label className="block text-sm font-medium text-navy-900" htmlFor={`edit-text-${review.id}`}>
            Your review
            <textarea
              id={`edit-text-${review.id}`}
              className={`${inputClass} mt-1`}
              value={draft.reviewText}
              onChange={(event) => setDraft({ ...draft, reviewText: event.target.value })}
              maxLength={1500}
              minLength={10}
              rows={4}
              required
            />
          </label>
          <div className="flex flex-wrap gap-3">
            <button disabled={busy} className="rounded-full bg-navy-900 px-5 py-3 text-sm font-semibold text-white disabled:opacity-60">
              {busy ? "Saving…" : "Save changes"}
            </button>
            <button type="button" disabled={busy} onClick={() => setEditing(false)} className="rounded-full border border-navy-900/20 px-5 py-3 text-sm font-semibold text-navy-900">
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-navy-800/80">
          {review.reviewText}
        </p>
      )}

      {error && <p className="mt-3 text-sm text-red-700" role="alert">{error}</p>}

      {!editing && (
        <details className="mt-4 border-t border-navy-900/10 pt-3">
          <summary className="cursor-pointer text-sm font-semibold text-navy-900">Manage this review</summary>
          {!unlocked ? (
            <div className="mt-3">
              <p className="text-xs leading-relaxed text-navy-800/65">
                Only the reviewer can edit or delete this post. Enter its private management code.
              </p>
              <label className="mt-2 block text-sm font-medium text-navy-900" htmlFor={`manage-code-${review.id}`}>
                Private management code
                <input
                  id={`manage-code-${review.id}`}
                  type="password"
                  className={`${inputClass} mt-1`}
                  value={codeInput}
                  onChange={(event) => setCodeInput(event.target.value)}
                  autoComplete="off"
                />
              </label>
              <button
                type="button"
                disabled={busy || codeInput.trim().length < 32}
                onClick={() => void unlockReview()}
                className="mt-3 rounded-full border border-navy-900/20 px-4 py-2 text-sm font-semibold text-navy-900 disabled:opacity-50"
              >
                {busy ? "Checking…" : "Unlock"}
              </button>
            </div>
          ) : (
            <div className="mt-3 flex flex-wrap gap-3">
              <button type="button" disabled={busy} onClick={() => setEditing(true)} className="rounded-full border border-navy-900/20 px-4 py-2 text-sm font-semibold text-navy-900 disabled:opacity-50">
                Edit review
              </button>
              <button type="button" disabled={busy} onClick={() => void deleteReview()} className="inline-flex items-center gap-2 rounded-full border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 disabled:opacity-50">
                <Trash2 size={15} /> Delete review
              </button>
            </div>
          )}
        </details>
      )}

      <p className="mt-3 break-all text-[10px] text-navy-800/40">Review reference: {review.id}</p>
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
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [newManagementCode, setNewManagementCode] = useState("");
  const [managementCodes, setManagementCodes] = useState<ReviewCodes>(readSavedCodes);
  const [displayName, setDisplayName] = useState("");
  const [tripDetails, setTripDetails] = useState("");
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [website, setWebsite] = useState("");

  async function loadPage(nextCursor: string | null = null) {
    setLoadError("");
    if (nextCursor) setLoadingMore(true);
    else setLoading(true);

    try {
      const query = nextCursor ? `?cursor=${encodeURIComponent(nextCursor)}` : "";
      const response = await fetch(`/api/reviews${query}`, {
        headers: { Accept: "application/json" },
      });
      const data = (await response.json()) as ReviewPage & { error?: string };
      if (!response.ok) throw new Error(data.error || "Could not load reviews.");
      setReviews((current) => nextCursor ? [...current, ...data.reviews] : data.reviews);
      setCursor(data.cursor);
      setHasMore(data.hasMore);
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

  function storeManagementCode(id: string, code: string) {
    setManagementCodes((current) => {
      const next = { ...current, [id]: code };
      try {
        window.localStorage.setItem(CODE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // The recovery code remains visible after posting if browser storage is unavailable.
      }
      return next;
    });
  }

  function removeManagementCode(id: string) {
    setManagementCodes((current) => {
      const next = { ...current };
      delete next[id];
      try {
        window.localStorage.setItem(CODE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // The review has already been deleted from the server.
      }
      return next;
    });
  }

  async function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setSubmitError("");
    setSubmitMessage("");
    setNewManagementCode("");

    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ displayName, tripDetails, rating, reviewText, website }),
      });
      const data = (await response.json()) as { review?: Review; managementCode?: string; error?: string };
      if (!response.ok) throw new Error(data.error || "Could not save your review.");

      if (data.review) {
        setReviews((current) => [data.review!, ...current]);
        if (data.managementCode) {
          storeManagementCode(data.review.id, data.managementCode);
          setNewManagementCode(data.managementCode);
        }
        setSubmitMessage("Thanks—your review is posted and will remain available to future visitors.");
      } else {
        setSubmitMessage("Thanks for your review.");
      }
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

  function updateReview(updated: Review) {
    setReviews((current) => current.map((review) => review.id === updated.id ? updated : review));
  }

  function deleteReview(id: string) {
    setReviews((current) => current.filter((review) => review.id !== id));
    removeManagementCode(id);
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
          <form onSubmit={submitReview} className="rounded-3xl border border-navy-900/10 bg-white p-6 shadow-xl sm:p-8">
            <h3 className="font-display text-2xl font-bold text-navy-900">Write a review</h3>
            <p className="mt-2 text-sm text-navy-800/65">
              Your name, rating, trip details, and review will be visible to visitors.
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
            {submitMessage && <p className="mt-4 text-sm font-medium text-green-800" role="status">{submitMessage}</p>}
            {newManagementCode && (
              <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-navy-900" role="status">
                <p className="font-semibold">Save this private code to manage your review on another device.</p>
                <p className="mt-1 text-xs">It is not shown publicly and cannot be recovered if you lose it. It is also saved in this browser.</p>
                <code className="mt-2 block break-all rounded bg-white p-2 text-xs">{newManagementCode}</code>
                <button
                  type="button"
                  onClick={() => void navigator.clipboard?.writeText(newManagementCode)}
                  className="mt-2 inline-flex items-center gap-2 text-xs font-semibold underline"
                >
                  <Copy size={14} /> Copy code
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy-900 py-4 font-semibold text-white transition hover:bg-saffron-500 hover:text-navy-950 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Posting…" : "Post Review"} <Send size={18} />
            </button>
          </form>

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
              {reviews.map((review) => (
                <ReviewCard
                  key={review.id}
                  review={review}
                  managementCode={managementCodes[review.id]}
                  onCodeSaved={storeManagementCode}
                  onUpdated={updateReview}
                  onDeleted={deleteReview}
                />
              ))}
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
