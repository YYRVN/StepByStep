// Week 6 of the curriculum: client-side form validation with clear error messages.
// Every validator returns an object of { field: message }; an empty object means "valid".

// Sanity bounds so a typo can't put a marker in the middle of the ocean.
const SARAJEVO_BOUNDS = { minLat: 43.75, maxLat: 43.95, minLng: 18.2, maxLng: 18.55 }

export function validateLocationForm(values) {
  const errors = {}

  if (!values.name || values.name.trim().length < 3) {
    errors.name = 'Please enter a name with at least 3 characters.'
  }
  if (!values.category) {
    errors.category = 'Please choose a category.'
  }
  if (!values.district) {
    errors.district = 'Please choose a district.'
  }

  const lat = Number(values.lat)
  const lng = Number(values.lng)
  if (values.lat === '' || Number.isNaN(lat)) {
    errors.lat = 'Latitude is required (e.g. 43.8594).'
  } else if (lat < SARAJEVO_BOUNDS.minLat || lat > SARAJEVO_BOUNDS.maxLat) {
    errors.lat = 'Latitude must be inside the Sarajevo area (43.75 – 43.95).'
  }

  if (values.lng === '' || Number.isNaN(lng)) {
    errors.lng = 'Longitude is required (e.g. 18.4316).'
  } else if (lng < SARAJEVO_BOUNDS.minLng || lng > SARAJEVO_BOUNDS.maxLng) {
    errors.lng = 'Longitude must be inside the Sarajevo area (18.20 – 18.55).'
  }

  if (!values.description || values.description.trim().length < 20) {
    errors.description = 'Please describe the place in at least 20 characters.'
  }

  return errors
}

export function validateReviewForm(values) {
  const errors = {}

  if (!values.name || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).'
  }
  const rating = Number(values.rating)
  if (!values.rating || Number.isNaN(rating) || rating < 1 || rating > 5) {
    errors.rating = 'Please choose a rating from 1 to 5.'
  }
  if (!values.comment || values.comment.trim().length < 10) {
    errors.comment = 'Please write at least 10 characters so others understand your experience.'
  }

  return errors
}

export function validateRequestForm(values) {
  const errors = {}

  if (!values.question || values.question.trim().length < 10) {
    errors.question = 'Please write your question with at least 10 characters.'
  }

  return errors
}

export function validateAnswerForm(values) {
  const errors = {}

  if (!values.name || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).'
  }
  if (!values.text || values.text.trim().length < 5) {
    errors.text = 'Please write an answer with at least 5 characters.'
  }

  return errors
}