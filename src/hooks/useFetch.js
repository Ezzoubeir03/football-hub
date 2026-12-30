import axios from 'axios'
import { useCallback, useEffect, useState } from 'react'
import { describeError } from '../api/client'

// Loads data with a fetcher function and tracks loading and error state.
// The fetcher must be a stable function (defined outside components, or wrapped in useCallback).
export function useFetch(fetcher) {
  const [state, setState] = useState({ data: null, loading: true, error: null })
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    fetcher(controller.signal)
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((err) => {
        if (axios.isCancel(err)) return
        setState({ data: null, loading: false, error: describeError(err) })
      })
    return () => controller.abort()
  }, [fetcher, reloadKey])

  const reload = useCallback(() => {
    setState((s) => ({ ...s, loading: true, error: null }))
    setReloadKey((k) => k + 1)
  }, [])

  return { ...state, reload }
}
