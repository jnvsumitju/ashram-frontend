import axios from 'axios'

export function apiErrorMessage(e: unknown, fallback = 'Something went wrong'): string {
  if (axios.isAxiosError(e)) {
    const data = e.response?.data as { message?: string } | undefined
    if (data?.message) return data.message
    if (e.message) return e.message
  }
  return fallback
}
