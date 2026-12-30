import axios from 'axios'
import { useCallback, useEffect, useState } from 'react'
import { describeError } from '../api/client'

// Loads data with a fetcher function and tracks loading and error state.
// The fetcher must be stable (defined outside components, or wrapped in useCallback).
// When the fetcher changes (for example a new id), the old data is dropped and loading starts.
export function useFetch(fetcher) {
  const [state, setState] = useState({ fetcher: null, data: null, loading: true, error: null })
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    fetcher(controller.signal)
      .then((data) => setState({ fetcher, data, loading: false, error: null }))
      .catch((err) => {
        if (axios.isCancel(err)) return
        setState({ fetcher, data: null, loading: false, error: describeError(err) })
      })
    return () => controller.abort()
  }, [fetcher, reloadKey])

  const reload = useCallback(() => {
    setState((s) => ({ ...s, loading: true, error: null }))
    setReloadKey((k) => k + 1)
  }, [])

  const stale = state.fetcher !== fetcher
  return {
    data: stale ? null : state.data,
    loading: stale || state.loading,
    error: stale ? null : state.error,
    reload,
  }
}
