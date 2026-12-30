import axios from 'axios'

// Same-origin calls: in development Vite forwards /api to the backend (see vite.config.js).
const api = axios.create({ timeout: 10000 })

export function describeError(err) {
  if (err.response) {
    return err.response.data?.detail || `The server returned an error (${err.response.status}).`
  }
  if (err.request) {
    return 'Cannot reach the server. Check that the backend is running.'
  }
  return 'Something went wrong.'
}

export default api
