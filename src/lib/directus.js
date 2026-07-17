const API = 'http://localhost:8055'
const TOKEN_KEY = 'fersol_token'

export const directus = {
  get token() {
    return localStorage.getItem(TOKEN_KEY)
  },

  set token(val) {
    if (val) localStorage.setItem(TOKEN_KEY, val)
    else localStorage.removeItem(TOKEN_KEY)
  },

  headers(extra = {}) {
    const h = { 'Content-Type': 'application/json', ...extra }
    if (this.token) h['Authorization'] = `Bearer ${this.token}`
    return h
  },

  async get(path) {
    const res = await fetch(`${API}${path}`, { headers: this.headers() })
    if (!res.ok) throw new Error(`GET ${path}: ${res.status}`)
    return res.json()
  },

  async post(path, data, auth = false) {
    const h = auth ? this.headers() : { 'Content-Type': 'application/json' }
    if (auth && this.token) h['Authorization'] = `Bearer ${this.token}`
    const res = await fetch(`${API}${path}`, {
      method: 'POST',
      headers: h,
      body: JSON.stringify(data),
    })
    if (!res.ok) throw new Error(`POST ${path}: ${res.status} ${await res.text()}`)
    return res.json()
  },

  // Auth
  async login(email, password) {
    const r = await this.post('/auth/login', { email, password })
    this.token = r.data.access_token
    return r.data
  },

  async register(email, password, name) {
    const r = await this.post('/users', {
      email, password, first_name: name,
      role: null, // will use public registration role
    }, false)
    return r.data
  },

  logout() {
    this.token = null
  },
}
