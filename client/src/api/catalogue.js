const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export async function apiGet(path) {
  let response

  try {
    response = await fetch(`${API_BASE_URL}${path}`)
  } catch {
    throw new ApiError('The catalogue could not be reached. Check that the API is running.', 0)
  }

  let body
  try {
    body = await response.json()
  } catch {
    throw new ApiError('The catalogue returned a response that could not be read.', response.status)
  }

  if (!response.ok || !body || body.success !== true || !('data' in body)) {
    throw new ApiError(
      typeof body?.message === 'string' ? body.message : 'The catalogue request failed.',
      response.status,
    )
  }

  return body
}

export async function askAssistant({ slug, question, recentTurns }) {
  let response

  try {
    response = await fetch(`${API_BASE_URL}/api/assistant`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug, question, recentTurns }),
    })
  } catch {
    throw new ApiError('The assistant could not be reached. Check that the API is running.', 0)
  }

  let body
  try {
    body = await response.json()
  } catch {
    throw new ApiError('The assistant returned a response that could not be read.', response.status)
  }

  if (!response.ok || !body || body.success !== true || !body.data || typeof body.data.answer !== 'string') {
    throw new ApiError(
      typeof body?.message === 'string' ? body.message : 'The assistant request failed.',
      response.status,
    )
  }

  return body.data
}

export function productListPath({ category, search }) {
  const params = new URLSearchParams()
  if (category) {
    params.set('category', category)
  }
  if (search) {
    params.set('search', search)
  }
  const query = params.toString()
  return query ? `/api/products?${query}` : '/api/products'
}
