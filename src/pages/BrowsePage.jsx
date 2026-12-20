import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLocations } from '../context/LocationContext'
import LocationCard from '../components/LocationCard'
import { CATEGORIES, FEATURES } from '../utils/categories'

const selectClass =
  'mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-200'

export default function BrowsePage() {
  const { loading, loadError, locations, isVerified } = useLocations()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [district, setDistrict] = useState('all')
  const [requiredFeatures, setRequiredFeatures] = useState([])
  const [verifiedOnly, setVerifiedOnly] = useState(false)
  const [sort, setSort] = useState('name')

  const districts = useMemo(
    () => [...new Set(locations.map((location) => location.district))].sort(),
    [locations],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const result = locations.filter((location) => {
      if (
        q &&
        !`${location.name} ${location.district} ${location.description}`.toLowerCase().includes(q)
      ) {
        return false
      }
      if (category !== 'all' && location.category !== category) return false
      if (district !== 'all' && location.district !== district) return false
      if (verifiedOnly && !isVerified(location)) return false
      if (requiredFeatures.some((featureId) => !location.features?.[featureId])) return false
      return true
    })

    if (sort === 'features') {
      return [...result].sort(
        (a, b) =>
          FEATURES.filter((feature) => b.features?.[feature.id]).length -
          FEATURES.filter((feature) => a.features?.[feature.id]).length,
      )
    }
    if (sort === 'verified') {
      return [...result].sort((a, b) => Number(isVerified(b)) - Number(isVerified(a)))
    }
    return [...result].sort((a, b) => a.name.localeCompare(b.name))
  }, [locations, query, category, district, verifiedOnly, requiredFeatures, sort, isVerified])

  const toggleFeature = (featureId) => {
    setRequiredFeatures((prev) =>
      prev.includes(featureId)
        ? prev.filter((id) => id !== featureId)
        : [...prev, featureId],
    )
  }

  const pillClass = (active) =>
    `inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-colors ${
      active
        ? 'border-teal-600 bg-teal-50 text-teal-700'
        : 'border-slate-300 bg-white text-slate-600 hover:border-teal-400'
    }`

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-bold">Browse places</h1>
      <p className="mt-1 text-sm text-slate-500" role="status">
        {loading ? 'Loading…' : `${filtered.length} of ${locations.length} places match your filters.`}
      </p>

      <form
        role="search"
        aria-label="Filter places"
        className="mt-4 rounded-2xl border border-slate-200 bg-white p-4"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <label htmlFor="search" className="block text-sm font-medium text-slate-700">
              Search
            </label>
            <input
              id="search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Name, district or description…"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-200"
            />
          </div>
          <div>
            <label htmlFor="category-filter" className="block text-sm font-medium text-slate-700">
              Category
            </label>
            <select
              id="category-filter"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className={selectClass}
            >
              <option value="all">All categories</option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="district-filter" className="block text-sm font-medium text-slate-700">
              District
            </label>
            <select
              id="district-filter"
              value={district}
              onChange={(event) => setDistrict(event.target.value)}
              className={selectClass}
            >
              <option value="all">All districts</option>
              {districts.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>

        <fieldset className="mt-4">
          <legend className="text-sm font-medium text-slate-700">Must have</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {FEATURES.map((feature) => (
              <label key={feature.id} className={pillClass(requiredFeatures.includes(feature.id))}>
                <input
                  type="checkbox"
                  checked={requiredFeatures.includes(feature.id)}
                  onChange={() => toggleFeature(feature.id)}
                  className="accent-teal-600"
                />
                <span aria-hidden="true">{feature.icon}</span> {feature.label}
              </label>
            ))}
            <label className={pillClass(verifiedOnly)}>
              <input
                type="checkbox"
                checked={verifiedOnly}
                onChange={(event) => setVerifiedOnly(event.target.checked)}
                className="accent-teal-600"
              />
              <span aria-hidden="true">✔</span> Verified only
            </label>
          </div>
        </fieldset>

        <div className="mt-4 max-w-xs">
          <label htmlFor="sort" className="block text-sm font-medium text-slate-700">
            Sort by
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className={selectClass}
          >
            <option value="name">Name (A–Z)</option>
            <option value="features">Most features</option>
            <option value="verified">Verified first</option>
          </select>
        </div>
      </form>

      {loadError && (
        <p
          role="alert"
          className="mt-4 rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700"
        >
          {loadError}
        </p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((location) => (
          <LocationCard key={location.id} location={location} />
        ))}
      </div>

      {filtered.length === 0 && !loading && (
        <p className="mt-6 rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
          No places match your filters. Try removing a filter — or{' '}
          <Link to="/add" className="font-medium text-teal-700 hover:underline">
            add the place yourself
          </Link>
          .
        </p>
      )}
    </div>
  )
}