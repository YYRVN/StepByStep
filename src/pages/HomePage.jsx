import { Link } from 'react-router-dom'
import { useLocations } from '../context/LocationContext'
import MapView from '../components/MapView'
import LocationCard from '../components/LocationCard'

export default function HomePage() {
  const { loading, loadError, locations, isVerified } = useLocations()

  const verifiedCount = locations.filter(isVerified).length

  return (
    <div>
      <section className="bg-teal-700 text-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h1 className="text-3xl font-bold sm:text-4xl">Know before you go.</h1>
          <p className="mt-3 max-w-2xl text-teal-50">
            Step by Step is a community-built map of Sarajevo's accessibility: step-free entrances, ramps,
            elevators, accessible restrooms and parking — reported and confirmed by residents who use
            them every day.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/browse"
              className="rounded-lg bg-white px-4 py-2 font-semibold text-teal-700 hover:bg-teal-50"
            >
              Browse places
            </Link>
            <Link
              to="/add"
              className="rounded-lg border border-teal-300 px-4 py-2 font-semibold text-white hover:bg-teal-600"
            >
              Add a place
            </Link>
          </div>
          <dl className="mt-8 flex flex-wrap gap-8 text-sm">
            <div>
              <dt className="text-teal-200">Places mapped</dt>
              <dd className="text-2xl font-bold">{loading ? '…' : locations.length}</dd>
            </div>
            <div>
              <dt className="text-teal-200">Community verified</dt>
              <dd className="text-2xl font-bold">{loading ? '…' : verifiedCount}</dd>
            </div>
            <div>
              <dt className="text-teal-200">Features tracked</dt>
              <dd className="text-2xl font-bold">5</dd>
            </div>
          </dl>
        </div>
      </section>

      <section aria-labelledby="how-heading" className="mx-auto max-w-6xl px-4 py-10">
        <h2 id="how-heading" className="text-xl font-semibold">How it works</h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-3">
          <li className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="font-semibold">1 · Explore</p>
            <p className="mt-1 text-sm text-slate-500">
              Search the map or the list for exactly what you need: a ramp, an elevator, an accessible
              restroom.
            </p>
          </li>
          <li className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="font-semibold">2 · Add &amp; confirm</p>
            <p className="mt-1 text-sm text-slate-500">
              Know a place? Add it with its features. See something listed? Confirm it is still accurate —
              two confirmations make it community verified.
            </p>
          </li>
          <li className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="font-semibold">3 · Ask the community</p>
            <p className="mt-1 text-sm text-slate-500">
              Missing information? Post a question about a place and locals who know it will answer.
            </p>
          </li>
        </ol>
      </section>

      <section aria-labelledby="map-heading" className="mx-auto max-w-6xl px-4 pb-10">
        <h2 id="map-heading" className="text-xl font-semibold">The map</h2>
        <p className="mt-1 text-sm text-slate-500">
          Every marker is a real Sarajevo location. Click a marker for details — or use the{' '}
          <Link to="/browse" className="font-medium text-teal-700 hover:underline">
            list view
          </Link>{' '}
          if you prefer text.
        </p>
        <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
          {loadError ? (
            <p role="alert" className="p-6 text-sm text-rose-700">
              {loadError}
            </p>
          ) : (
            <MapView locations={locations} height={440} />
          )}
        </div>
      </section>

      <section aria-labelledby="picks-heading" className="mx-auto max-w-6xl px-4 pb-12">
        <h2 id="picks-heading" className="text-xl font-semibold">Verified and ready to use</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {locations
            .filter(isVerified)
            .slice(0, 6)
            .map((location) => (
              <LocationCard key={location.id} location={location} />
            ))}
        </div>
      </section>
    </div>
  )
}