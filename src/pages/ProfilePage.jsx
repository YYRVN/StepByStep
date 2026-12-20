import { Link } from 'react-router-dom'
import { useLocations } from '../context/LocationContext'
import { FEATURES } from '../utils/categories'

export default function ProfilePage() {
  const { userLocations, savedIds, reviews, requests, confirmations, getLocation } = useLocations()

  const confirmationCount = Object.values(confirmations).reduce((sum, count) => sum + count, 0)

  const stats = [
    { label: 'Places added', value: userLocations.length },
    { label: 'Confirmations made', value: confirmationCount },
    { label: 'Saved places', value: savedIds.length },
    { label: 'Reviews written', value: reviews.length },
    { label: 'Questions asked', value: requests.length },
  ]

  const savedLocations = savedIds.map(getLocation).filter(Boolean)

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-bold">Your profile</h1>
      <p className="mt-1 text-sm text-slate-500">
        Everything you contribute lives in this browser (localStorage) — no account needed, your data
        stays yours.
      </p>

      <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-4">
            <dt className="text-sm text-slate-500">{stat.label}</dt>
            <dd className="mt-1 text-2xl font-bold text-teal-700">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <section aria-labelledby="added-heading" className="mt-8">
        <h2 id="added-heading" className="text-lg font-semibold">
          Places you added
        </h2>
        {userLocations.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">
            Nothing yet —{' '}
            <Link to="/add" className="font-medium text-teal-700 hover:underline">
              add your first place
            </Link>
            .
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {userLocations.map((location) => (
              <li key={location.id} className="flex items-center justify-between gap-3 p-4">
                <div>
                  <Link to={`/location/${location.id}`} className="font-medium text-teal-700 hover:underline">
                    {location.name}
                  </Link>
                  <p className="text-xs text-slate-500">{location.district}</p>
                </div>
                <span className="text-xs text-slate-400">
                  {FEATURES.filter((feature) => location.features?.[feature.id]).length}/5 features
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="saved-heading" className="mt-8">
        <h2 id="saved-heading" className="text-lg font-semibold">
          Saved places
        </h2>
        {savedLocations.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">Tap ♡ on any place to save it here.</p>
        ) : (
          <ul className="mt-3 flex flex-wrap gap-2">
            {savedLocations.map((location) => (
              <li key={location.id}>
                <Link
                  to={`/location/${location.id}`}
                  className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-sm hover:border-teal-400"
                >
                  ♥ {location.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="reviews-heading" className="mt-8">
        <h2 id="reviews-heading" className="text-lg font-semibold">
          Your reviews
        </h2>
        {reviews.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">No reviews yet.</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {reviews.map((review) => {
              const place = getLocation(review.locationId)
              return (
                <li key={review.id} className="rounded-lg border border-slate-200 bg-white p-3 text-sm">
                  <p className="font-medium">
                    <span aria-label={`${review.rating} out of 5 stars`}>
                      {'★'.repeat(review.rating)}
                      {'☆'.repeat(5 - review.rating)}
                    </span>{' '}
                    {place ? (
                      <Link to={`/location/${place.id}`} className="text-teal-700 hover:underline">
                        {place.name}
                      </Link>
                    ) : (
                      <span className="text-slate-500">(place no longer available)</span>
                    )}
                  </p>
                  <p className="mt-1 text-slate-600">{review.comment}</p>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      <section aria-labelledby="questions-heading" className="mt-8">
        <h2 id="questions-heading" className="text-lg font-semibold">
          Your questions
        </h2>
        {requests.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">No questions asked yet.</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {requests.map((request) => {
              const place = getLocation(request.locationId)
              return (
                <li key={request.id} className="rounded-lg border border-slate-200 bg-white p-3 text-sm">
                  <p>{request.question}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {place ? (
                      <Link to={`/location/${place.id}`} className="text-teal-700 hover:underline">
                        {place.name}
                      </Link>
                    ) : (
                      '(place no longer available)'
                    )}{' '}
                    · {request.answers.length} answer{request.answers.length === 1 ? '' : 's'}
                  </p>
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </div>
  )
}