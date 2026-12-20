import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLocations } from '../context/LocationContext'
import { CATEGORIES, DISTRICTS, FEATURES } from '../utils/categories'
import { validateLocationForm } from '../utils/validation'

const EMPTY_FORM = {
  name: '',
  category: '',
  district: '',
  lat: '',
  lng: '',
  description: '',
  features: {
    stepFreeEntrance: false,
    ramp: false,
    elevator: false,
    accessibleRestroom: false,
    accessibleParking: false,
  },
}

const inputClass = (hasError) =>
  `mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
    hasError
      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
      : 'border-slate-300 focus:border-teal-500 focus:ring-teal-200'
  }`

function FormField({ id, label, error, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-0.5 text-xs text-slate-500">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-rose-600">
          {error}
        </p>
      )}
    </div>
  )
}

export default function AddLocationPage() {
  const { addLocation } = useLocations()
  const navigate = useNavigate()
  const [values, setValues] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const describedBy = (id, hasHint) =>
    [hasHint ? `${id}-hint` : null, errors[id] ? `${id}-error` : null]
      .filter(Boolean)
      .join(' ') || undefined

  const handleChange = (event) => {
    const { name, value } = event.target
    const nextValues = { ...values, [name]: value }
    setValues(nextValues)
    // After the first submit attempt, errors clear live as the user fixes them.
    if (submitted) setErrors(validateLocationForm(nextValues))
  }

  const handleFeatureToggle = (featureId) => {
    setValues((prev) => ({
      ...prev,
      features: { ...prev.features, [featureId]: !prev.features[featureId] },
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    const nextErrors = validateLocationForm(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      // Move focus to the first invalid control once React has rendered the errors.
      window.setTimeout(() => {
        document.querySelector('[aria-invalid="true"]')?.focus()
      }, 0)
      return
    }
    const created = addLocation({
      name: values.name.trim(),
      category: values.category,
      district: values.district,
      lat: Number(values.lat),
      lng: Number(values.lng),
      description: values.description.trim(),
      features: values.features,
    })
    navigate(`/location/${created.id}`, { state: { justAdded: true } })
  }

  const errorList = Object.entries(errors)

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-bold">Add a place</h1>
      <p className="mt-1 text-sm text-slate-500">
        Know a place in Sarajevo that helps people with limited mobility? Share it. Your submission goes
        live right away and becomes <strong>community verified</strong> after two confirmations from other
        users.
      </p>

      {submitted && errorList.length > 0 && (
        <div
          role="alert"
          className="mt-4 rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
        >
          <p className="font-semibold">
            Please fix {errorList.length} problem{errorList.length > 1 ? 's' : ''}:
          </p>
          <ul className="mt-1 list-disc pl-5">
            {errorList.map(([field, message]) => (
              <li key={field}>{message}</li>
            ))}
          </ul>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-6"
      >
        <FormField id="name" label="Place name" error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy('name', false)}
            className={inputClass(Boolean(errors.name))}
            placeholder="e.g. Public library in Ilidža"
          />
        </FormField>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField id="category" label="Category" error={errors.category}>
            <select
              id="category"
              name="category"
              value={values.category}
              onChange={handleChange}
              aria-invalid={Boolean(errors.category)}
              aria-describedby={describedBy('category', false)}
              className={inputClass(Boolean(errors.category))}
            >
              <option value="">Choose a category…</option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </FormField>

          <FormField id="district" label="District" error={errors.district}>
            <select
              id="district"
              name="district"
              value={values.district}
              onChange={handleChange}
              aria-invalid={Boolean(errors.district)}
              aria-describedby={describedBy('district', false)}
              className={inputClass(Boolean(errors.district))}
            >
              <option value="">Choose a district…</option>
              {DISTRICTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField id="lat" label="Latitude" error={errors.lat} hint="Example: 43.8594">
            <input
              id="lat"
              name="lat"
              type="number"
              step="any"
              value={values.lat}
              onChange={handleChange}
              aria-invalid={Boolean(errors.lat)}
              aria-describedby={describedBy('lat', true)}
              className={inputClass(Boolean(errors.lat))}
              placeholder="43.8594"
            />
          </FormField>
          <FormField id="lng" label="Longitude" error={errors.lng} hint="Example: 18.4316">
            <input
              id="lng"
              name="lng"
              type="number"
              step="any"
              value={values.lng}
              onChange={handleChange}
              aria-invalid={Boolean(errors.lng)}
              aria-describedby={describedBy('lng', true)}
              className={inputClass(Boolean(errors.lng))}
              placeholder="18.4316"
            />
          </FormField>
        </div>

        <FormField
          id="description"
          label="Description"
          error={errors.description}
          hint="At least 20 characters — what makes this place accessible?"
        >
          <textarea
            id="description"
            name="description"
            rows={4}
            value={values.description}
            onChange={handleChange}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={describedBy('description', true)}
            className={inputClass(Boolean(errors.description))}
            placeholder="Ramp at the side entrance, elevator to the first floor…"
          />
        </FormField>

        <fieldset>
          <legend className="text-sm font-medium text-slate-700">
            Accessibility features (check all that apply)
          </legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {FEATURES.map((feature) => (
              <label
                key={feature.id}
                className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm hover:border-teal-300"
              >
                <input
                  type="checkbox"
                  checked={values.features[feature.id]}
                  onChange={() => handleFeatureToggle(feature.id)}
                  className="accent-teal-600"
                />
                <span aria-hidden="true">{feature.icon}</span> {feature.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex gap-3">
          <button
            type="submit"
            className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-300"
          >
            Add place
          </button>
          <button
            type="button"
            onClick={() => {
              setValues(EMPTY_FORM)
              setErrors({})
              setSubmitted(false)
            }}
            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            Clear form
          </button>
        </div>
      </form>
    </div>
  )
}