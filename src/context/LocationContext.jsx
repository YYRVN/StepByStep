import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

// Single source of truth for locations, saved places, reviews, requests and confirmations.
// Seed data comes from a fetched JSON file (Week 7: Fetch API + error handling);
// everything the user creates lives in localStorage (Week 5: data handling).

const LocationContext = createContext(null)

const LS_KEYS = {
  userLocations: 'stepbystep.userLocations.v1',
  saved: 'stepbystep.saved.v1',
  reviews: 'stepbystep.reviews.v1',
  requests: 'stepbystep.requests.v1',
  confirmations: 'stepbystep.confirmations.v1',
}

// A community submission becomes "verified" once it collects this many confirmations.
const VERIFY_THRESHOLD = 2

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage can be unavailable (private mode). The app keeps working in memory.
  }
}

export function LocationProvider({ children }) {
  const [seedLocations, setSeedLocations] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(null)

  const [userLocations, setUserLocations] = useState(() => readStorage(LS_KEYS.userLocations, []))
  const [savedIds, setSavedIds] = useState(() => readStorage(LS_KEYS.saved, []))
  const [reviews, setReviews] = useState(() => readStorage(LS_KEYS.reviews, []))
  const [requests, setRequests] = useState(() => readStorage(LS_KEYS.requests, []))
  const [confirmations, setConfirmations] = useState(() => readStorage(LS_KEYS.confirmations, {}))

  // Fetch the seed dataset, with promise error handling and cancellation.
  useEffect(() => {
    const controller = new AbortController()
    fetch(`${import.meta.env.BASE_URL}data/locations.json`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Could not load the location data (HTTP ${response.status}).`)
        }
        return response.json()
      })
      .then((data) => {
        setSeedLocations(data)
        setLoading(false)
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setLoadError(error.message)
          setLoading(false)
        }
      })
    return () => controller.abort()
  }, [])

  // Persist every slice of user data as it changes.
  useEffect(() => writeStorage(LS_KEYS.userLocations, userLocations), [userLocations])
  useEffect(() => writeStorage(LS_KEYS.saved, savedIds), [savedIds])
  useEffect(() => writeStorage(LS_KEYS.reviews, reviews), [reviews])
  useEffect(() => writeStorage(LS_KEYS.requests, requests), [requests])
  useEffect(() => writeStorage(LS_KEYS.confirmations, confirmations), [confirmations])

  const locations = useMemo(
    () => [...userLocations, ...seedLocations],
    [userLocations, seedLocations],
  )

  const getLocation = useCallback(
    (id) => locations.find((location) => location.id === id) ?? null,
    [locations],
  )

  const addLocation = useCallback((data) => {
    const newLocation = {
      ...data,
      id: `user-${Date.now()}`,
      verified: false,
      source: 'community',
      createdAt: new Date().toISOString(),
    }
    setUserLocations((prev) => [newLocation, ...prev])
    return newLocation
  }, [])

  const confirmationsFor = useCallback(
    (id) => confirmations[id] ?? 0,
    [confirmations],
  )

  const confirmLocation = useCallback((id) => {
    setConfirmations((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }))
  }, [])

  const isVerified = useCallback(
    (location) =>
      location.verified === true || (confirmations[location.id] ?? 0) >= VERIFY_THRESHOLD,
    [confirmations],
  )

  const toggleSaved = useCallback((id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((savedId) => savedId !== id) : [...prev, id],
    )
  }, [])

  const isSaved = useCallback((id) => savedIds.includes(id), [savedIds])

  const addReview = useCallback((review) => {
    const newReview = { ...review, id: `review-${Date.now()}`, createdAt: new Date().toISOString() }
    setReviews((prev) => [newReview, ...prev])
    return newReview
  }, [])

  const reviewsFor = useCallback(
    (locationId) => reviews.filter((review) => review.locationId === locationId),
    [reviews],
  )

  const addRequest = useCallback((request) => {
    const newRequest = {
      ...request,
      id: `request-${Date.now()}`,
      createdAt: new Date().toISOString(),
      answers: [],
    }
    setRequests((prev) => [newRequest, ...prev])
    return newRequest
  }, [])

  const requestsFor = useCallback(
    (locationId) => requests.filter((request) => request.locationId === locationId),
    [requests],
  )

  const answerRequest = useCallback((requestId, answer) => {
    const newAnswer = { ...answer, id: `answer-${Date.now()}`, createdAt: new Date().toISOString() }
    setRequests((prev) =>
      prev.map((request) =>
        request.id === requestId
          ? { ...request, answers: [...request.answers, newAnswer] }
          : request,
      ),
    )
  }, [])

  const value = useMemo(
    () => ({
      loading,
      loadError,
      locations,
      userLocations,
      getLocation,
      addLocation,
      confirmLocation,
      confirmationsFor,
      confirmations,
      isVerified,
      savedIds,
      toggleSaved,
      isSaved,
      reviews,
      addReview,
      reviewsFor,
      requests,
      addRequest,
      requestsFor,
      answerRequest,
    }),
    [
      loading,
      loadError,
      locations,
      userLocations,
      getLocation,
      addLocation,
      confirmLocation,
      confirmationsFor,
      confirmations,
      isVerified,
      savedIds,
      toggleSaved,
      isSaved,
      reviews,
      addReview,
      reviewsFor,
      requests,
      addRequest,
      requestsFor,
      answerRequest,
    ],
  )

  return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>
}

export function useLocations() {
  const context = useContext(LocationContext)
  if (!context) {
    throw new Error('useLocations must be used inside a LocationProvider.')
  }
  return context
}