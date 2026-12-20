import { featureOf } from '../utils/categories'

// Shows one accessibility feature. `present` decides green (available) or grey (not available).
export default function FeatureBadge({ featureId, present }) {
  const feature = featureOf(featureId)
  if (!feature) return null

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium ${
        present ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-400'
      }`}
    >
      <span aria-hidden="true">{feature.icon}</span>
      {feature.label}
      <span className="sr-only">{present ? ' (available)' : ' (not available)'}</span>
    </span>
  )
}