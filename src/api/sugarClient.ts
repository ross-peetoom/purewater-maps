import axios from 'axios'

const BASE_URL = import.meta.env.VITE_SUGAR_BASE_URL

export const sugarClient = axios.create({
  baseURL: `${BASE_URL}/rest/v11_1`,
})

// Inject access token on every request
sugarClient.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// On 401: attempt silent token refresh, then retry
sugarClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true
      try {
        const refreshToken = sessionStorage.getItem('refresh_token')
        const res = await axios.post(`${BASE_URL}/oauth2/token`, {
          grant_type: 'refresh_token',
          refresh_token: refreshToken,
          client_id: 'sugar',
          client_secret: '',
          platform: 'base',
        })
        sessionStorage.setItem('access_token', res.data.access_token)
        sessionStorage.setItem('refresh_token', res.data.refresh_token)
        original.headers.Authorization = `Bearer ${res.data.access_token}`
        return sugarClient(original)
      } catch {
        sessionStorage.clear()
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)
