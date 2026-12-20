import { Link } from 'react-router-dom'
import { useLocations } from '../context/LocationContext'
import { FEATURES } from '../utils/categories'
import CategoryChip from './CategoryChip'
import VerifiedBadge from './VerifiedBadge'

export default function LocationCard({ location }) {
  const { isVerified, isSaved, toggleSaved } = useLocations()
  const presentFeatures = FEATURES.filter((feature) => location.features?.[feature.id])

  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <CategoryChip categoryId={location.category} />
        <button
          type="button"
          onClick={() => toggleSaved(location.id)}
          aria-pressed={isSaved(location.id)}
          aria-label={
            isSaved(location.id)
              ? `Remove ${location.name} from saved places`
              : `Save ${location.name}`
          }
          className={`text-xl leading-none transition-colors ${
            isSaved(location.id) ? 'text-rose-500' : 'text-slate-300 hover:text-rose-400'
          }`}
        >
          {isSaved(location.id) ? '♥' : '♡'}
        </button>
      </div>

      <h3 className="mt-3 text-base font-semibold text-slate-900">
        <Link to={`/location/${location.id}`} className="hover:text-teal-700">
          {location.name}
        </Link>
      </h3>
      <p className="mt-0.5 text-sm text-slate-500">{location.district}</p>

      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`Accessibility features of ${location.name}`}>
        {presentFeatures.length > 0 ? (
          presentFeatures.map((feature) => (
            <li
              key={feature.id}
              className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700"
            >
              <span aria-hidden="true">{feature.icon}</span> {feature.label}
            </li>
          ))
        ) : (
          <li className="text-xs text-slate-400">No features recorded yet</li>
        )}
      </ul>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
        <VerifiedBadge verified={isVerified(location)} />
        <Link
          to={`/location/${location.id}`}
          className="text-sm font-semibold text-teal-700 hover:underline"
        >
          Details →
        </Link>
      </div>
    </article>
  )
}