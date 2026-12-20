// Shared vocabulary for the whole app: categories, accessibility features, districts.
// Keeping these in one module means the map, filters and forms never disagree.

export const CATEGORIES = [
  { id: 'cultural', label: 'Cultural', color: '#7c3aed', emoji: '🏛️' },
  { id: 'park', label: 'Parks & Nature', color: '#16a34a', emoji: '🌳' },
  { id: 'transit', label: 'Transport', color: '#2563eb', emoji: '🚌' },
  { id: 'education', label: 'Education', color: '#0891b2', emoji: '📚' },
  { id: 'healthcare', label: 'Healthcare', color: '#dc2626', emoji: '🏥' },
  { id: 'shopping', label: 'Shopping', color: '#ea580c', emoji: '🛍️' },
  { id: 'food', label: 'Food & Drink', color: '#ca8a04', emoji: '☕' },
  { id: 'government', label: 'Government', color: '#475569', emoji: '🏢' },
  { id: 'other', label: 'Other', color: '#64748b', emoji: '📍' },
]

export const FEATURES = [
  { id: 'stepFreeEntrance', label: 'Step-free entrance', icon: '🚪' },
  { id: 'ramp', label: 'Wheelchair ramp', icon: '♿' },
  { id: 'elevator', label: 'Elevator', icon: '🛗' },
  { id: 'accessibleRestroom', label: 'Accessible restroom', icon: '🚻' },
  { id: 'accessibleParking', label: 'Accessible parking', icon: '🅿️' },
]

export const DISTRICTS = [
  'Centar',
  'Stari Grad',
  'Novo Sarajevo',
  'Ilidža',
  'Vogošća',
  'Hadžići',
  'Trnovo',
  'Other',
]

export function categoryOf(id) {
  return CATEGORIES.find((category) => category.id === id) ?? CATEGORIES[CATEGORIES.length - 1]
}

export function featureOf(id) {
  return FEATURES.find((feature) => feature.id === id)
}