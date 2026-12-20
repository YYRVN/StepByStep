import { useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { useLocations } from '../context/LocationContext'
import { FEATURES } from '../utils/categories'
import { validateReviewForm, validateRequestForm, validateAnswerForm } from '../utils/validation'
import MapView from '../components/MapView'
import FeatureBadge from '../components/FeatureBadge'
import CategoryChip from '../components/CategoryChip'
import VerifiedBadge from '../components/VerifiedBadge'

const fieldClass =
  'mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-200'

// Inline answer form used under every community question.
function AnswerForm({ requestId }) {
  const { answerRequest } = useLocations()
  const [values, setValues] = useState({ name: '', text: '' })
  const [errors, setErrors] = useState({})

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateAnswerForm(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    answerRequest(requestId, { name: values.name.trim(), text: values.text.trim() })
    setValues({ name: '', text: '' })
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-3 space-y-2 rounded-lg bg-slate-50 p-3">
      <label htmlFor={`answer-name-${requestId}`} className="block text-xs font-medium text-slate-600">
        Your name
      </label>
      <input
        id={`answer-name-${requestId}`}
        type="text"
        value={values.name}
        onChange={(event) => setValues((prev) => ({ ...prev, name: event.target.value }))}
        aria-invalid={Boolean(errors.name)}
        className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-200"
      />
      {errors.name && (
        <p role="alert" className="text-xs text-rose-600">
          {errors.name}
        </p>
      )}
      <label htmlFor={`answer-text-${requestId}`} className="block text-xs font-medium text-slate-600">
        Your answer
      </label>
      <textarea
        id={`answer-text-${requestId}`}
        rows={2}
        value={values.text}
        onChange={(event) => setValues((prev) => ({ ...prev, text: event.target.value }))}
        aria-invalid={Boolean(errors.text)}
        className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-200"
      />
      {errors.text && (
        <p role="alert" className="text-xs text-rose-600">
          {errors.text}
        </p>
      )}
      <button
        type="submit"
        className="rounded-lg bg-teal-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-700"
      >
        Post answer
      </button>
    </form>
  )
}

export default function LocationDetailPage() {
  const { id } = useParams()
  const routerLocation = useLocation()
  const {
    getLocation,
    isVerified,
    confirmLocation,
    confirmationsFor,
    toggleSaved,
    isSaved,
    addReview,
    reviewsFor,
    addRequest,
    requestsFor,
  } = useLocations()

  const [reviewValues, setReviewValues] = useState({ name: '', rating: '', comment: '' })
  const [reviewErrors, setReviewErrors] = useState({})
  const [reviewDone, setReviewDone] = useState(false)
  const [requestValues, setRequestValues] = useState({ question: '' })
  const [requestErrors, setRequestErrors] = useState({})
  const [requestDone, setRequestDone] = useState(false)

  const location = getLocation(id)

  if (!location) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Place not found</h1>
        <p className="mt-2 text-sm text-slate-500">
          This place may have been removed, or the link is wrong.
        </p>
        <Link
          to="/browse"
          className="mt-6 inline-block rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
        >
          Back to browse
        </Link>
      </div>
    )
  }

  const verified = isVerified(location)
  const confirmCount = confirmationsFor(location.id)
  const reviews = reviewsFor(location.id)
  const requests = requestsFor(location.id)
  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, review) => sum + Number(review.rating), 0) / reviews.length).toFixed(1)
      : null

  const handleReviewSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateReviewForm(reviewValues)
    setReviewErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    addReview({
      locationId: location.id,
      name: reviewValues.name.trim(),
      rating: Number(reviewValues.rating),
      comment: reviewValues.comment.trim(),
    })
    setReviewValues({ name: '', rating: '', comment: '' })
    setReviewDone(true)
  }

  const handleRequestSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateRequestForm(requestValues)
    setRequestErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    addRequest({ locationId: location.id, question: requestValues.question.trim() })
    setRequestValues({ question: '' })
    setRequestDone(true)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Link to="/browse" className="text-sm font-medium text-teal-700 hover:underline">
        ← Back to all places
      </Link>

      {routerLocation.state?.justAdded && (
        <p
          role="status"
          className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700"
        >
          Thanks! Your place was added. It becomes <strong>community verified</strong> after two
          confirmations from other users.
        </p>
      )}

      <header className="mt-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <CategoryChip categoryId={location.category} />
            <VerifiedBadge verified={verified} />
          </div>
          <h1 className="mt-2 text-3xl font-bold">{location.name}</h1>
          <p className="mt-1 text-sm text-slate-500">
            {location.district} ·{' '}
            {location.source === 'community' ? 'community submission' : 'surveyed entry'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => toggleSaved(location.id)}
          aria-pressed={isSaved(location.id)}
          className={`rounded-lg border px-4 py-2 text-sm font-semibold ${
            isSaved(location.id)
              ? 'border-rose-300 bg-rose-50 text-rose-600'
              : 'border-slate-300 text-slate-600 hover:border-rose-300 hover:text-rose-500'
          }`}
        >
          {isSaved(location.id) ? '♥ Saved' : '♡ Save'}
        </button>
      </header>

      <p className="mt-4 max-w-3xl text-slate-600">{location.description}</p>

      <section aria-labelledby="features-heading" className="mt-6">
        <h2 id="features-heading" className="text-lg font-semibold">
          Accessibility features
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {FEATURES.map((feature) => (
            <FeatureBadge
              key={feature.id}
              featureId={feature.id}
              present={Boolean(location.features?.[feature.id])}
            />
          ))}
        </div>
      </section>

      <section aria-labelledby="map-heading" className="mt-6">
        <h2 id="map-heading" className="text-lg font-semibold">
          Location on the map
        </h2>
        <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
          <MapView locations={[location]} focusId={location.id} height={320} />
        </div>
      </section>

      <section
        aria-labelledby="confirm-heading"
        className="mt-6 rounded-2xl border border-slate-200 bg-white p-5"
      >
        <h2 id="confirm-heading" className="text-lg font-semibold">
          Is this information accurate?
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          {verified
            ? 'This place is community verified. Thanks for keeping the data trustworthy!'
            : `${Math.max(2 - confirmCount, 0)} more confirmation(s) needed for community verification.`}
        </p>
        <button
          type="button"
          onClick={() => confirmLocation(location.id)}
          className="mt-3 rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
        >
          ✔ Confirm this information ({confirmCount})
        </button>
      </section>

      <section
        aria-labelledby="reviews-heading"
        className="mt-6 rounded-2xl border border-slate-200 bg-white p-5"
      >
        <h2 id="reviews-heading" className="text-lg font-semibold">
          Reviews{' '}
          {averageRating && (
            <span className="text-sm font-normal text-slate-500">
              · average {averageRating}/5 from {reviews.length} review{reviews.length > 1 ? 's' : ''}
            </span>
          )}
        </h2>

        {reviewDone && (
          <p role="status" className="mt-2 text-sm text-emerald-700">
            Thanks for your review!
          </p>
        )}

        <ul className="mt-3 space-y-3">
          {reviews.length === 0 && (
            <li className="text-sm text-slate-400">No reviews yet — be the first.</li>
          )}
          {reviews.map((review) => (
            <li key={review.id} className="rounded-lg bg-slate-50 p-3 text-sm">
              <p className="font-medium">
                <span aria-label={`${review.rating} out of 5 stars`}>
                  {'★'.repeat(review.rating)}
                  {'☆'.repeat(5 - review.rating)}
                </span>{' '}
                <span className="text-slate-500">· {review.name}</span>
              </p>
              <p className="mt-1 text-slate-600">{review.comment}</p>
            </li>
          ))}
        </ul>

        <form
          onSubmit={handleReviewSubmit}
          noValidate
          className="mt-4 space-y-3 border-t border-slate-100 pt-4"
        >
          <h3 className="text-sm font-semibold">Leave a review</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="review-name" className="block text-xs font-medium text-slate-600">
                Your name
              </label>
              <input
                id="review-name"
                type="text"
                value={reviewValues.name}
                onChange={(event) =>
                  setReviewValues((prev) => ({ ...prev, name: event.target.value }))
                }
                aria-invalid={Boolean(reviewErrors.name)}
                className={fieldClass}
              />
              {reviewErrors.name && (
                <p role="alert" className="mt-1 text-xs text-rose-600">
                  {reviewErrors.name}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="review-rating" className="block text-xs font-medium text-slate-600">
                Your rating
              </label>
              <select
                id="review-rating"
                value={reviewValues.rating}
                onChange={(event) =>
                  setReviewValues((prev) => ({ ...prev, rating: event.target.value }))
                }
                aria-invalid={Boolean(reviewErrors.rating)}
                className={fieldClass}
              >
                <option value="">Choose…</option>
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n} star{n > 1 ? 's' : ''}
                  </option>
                ))}
              </select>
              {reviewErrors.rating && (
                <p role="alert" className="mt-1 text-xs text-rose-600">
                  {reviewErrors.rating}
                </p>
              )}
            </div>
          </div>
          <div>
            <label htmlFor="review-comment" className="block text-xs font-medium text-slate-600">
              Your experience
            </label>
            <textarea
              id="review-comment"
              rows={3}
              value={reviewValues.comment}
              onChange={(event) =>
                setReviewValues((prev) => ({ ...prev, comment: event.target.value }))
              }
              aria-invalid={Boolean(reviewErrors.comment)}
              className={fieldClass}
            />
            {reviewErrors.comment && (
              <p role="alert" className="mt-1 text-xs text-rose-600">
                {reviewErrors.comment}
              </p>
            )}
          </div>
          <button
            type="submit"
            className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
          >
            Submit review
          </button>
        </form>
      </section>

      <section
        aria-labelledby="qa-heading"
        className="mt-6 rounded-2xl border border-slate-200 bg-white p-5"
      >
        <h2 id="qa-heading" className="text-lg font-semibold">
          Questions for the community
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Not sure about something? Ask, and someone who knows will answer.
        </p>

        {requestDone && (
          <p role="status" className="mt-2 text-sm text-emerald-700">
            Your question was posted.
          </p>
        )}

        <ul className="mt-3 space-y-4">
          {requests.length === 0 && (
            <li className="text-sm text-slate-400">No questions yet.</li>
          )}
          {requests.map((request) => (
            <li key={request.id} className="rounded-lg bg-slate-50 p-3">
              <p className="text-sm font-medium">{request.question}</p>
              {request.answers.length > 0 && (
                <ul className="mt-2 space-y-1 border-l-2 border-teal-200 pl-3">
                  {request.answers.map((answer) => (
                    <li key={answer.id} className="text-sm text-slate-600">
                      <span className="font-medium">{answer.name}:</span> {answer.text}
                    </li>
                  ))}
                </ul>
              )}
              <AnswerForm requestId={request.id} />
            </li>
          ))}
        </ul>

        <form
          onSubmit={handleRequestSubmit}
          noValidate
          className="mt-4 space-y-3 border-t border-slate-100 pt-4"
        >
          <div>
            <label htmlFor="request-question" className="block text-xs font-medium text-slate-600">
              Your question
            </label>
            <textarea
              id="request-question"
              rows={2}
              value={requestValues.question}
              onChange={(event) =>
                setRequestValues((prev) => ({ ...prev, question: event.target.value }))
              }
              aria-invalid={Boolean(requestErrors.question)}
              className={fieldClass}
              placeholder="Is the restroom on the first floor or the ground floor?"
            />
            {requestErrors.question && (
              <p role="alert" className="mt-1 text-xs text-rose-600">
                {requestErrors.question}
              </p>
            )}
          </div>
          <button
            type="submit"
            className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"
          >
            Post question
          </button>
        </form>
      </section>
    </div>
  )
}