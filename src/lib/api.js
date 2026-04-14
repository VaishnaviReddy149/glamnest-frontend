const API_URL = "http://localhost:5000/api"

export const signupUser = async (data) => {
  const response = await fetch(`${API_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  return response.json()
}

export const loginUser = async (data) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  return response.json()
}

export const getSalons = async (params = {}) => {
  const query = new URLSearchParams(params).toString()
  const response = await fetch(`${API_URL}/salons?${query}`)
  return response.json()
}

export const getSalon = async (id) => {
  const response = await fetch(`${API_URL}/salons/${id}`)
  return response.json()
}

export const createBooking = async (data, token) => {
  const response = await fetch(`${API_URL}/bookings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  })
  return response.json()
}

export const getMyBookings = async (token) => {
  const response = await fetch(`${API_URL}/bookings/my`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  return response.json()
}

export const createReview = async (data, token) => {
  const response = await fetch(`${API_URL}/reviews`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  })
  return response.json()
}