const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const getToken = () => {
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));
  return userInfo?.token || null;
};

const authHeaders = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${getToken()}`,
});

const handleResponse = async (res) => {
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
};

// ─── AUTH ────────────────────────────────────────────────────────────────────
export const loginUser = (email, password) =>
  fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  }).then(handleResponse);

export const registerUser = (name, email, password, role) =>
  fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password, role }),
  }).then(handleResponse);

export const forgotPassword = (email) =>
  fetch(`${BASE_URL}/auth/forgotpassword`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  }).then(handleResponse);

export const resetPassword = (token, password) =>
  fetch(`${BASE_URL}/auth/resetpassword/${token}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  }).then(handleResponse);

export const verifyOTP = (email, otp) =>
  fetch(`${BASE_URL}/auth/verify-otp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, otp }),
  }).then(handleResponse);

// ─── PROPERTIES ──────────────────────────────────────────────────────────────
export const fetchProperties = (params = '') =>
  fetch(`${BASE_URL}/properties?${params}`).then(handleResponse);

export const fetchPropertyById = (id) =>
  fetch(`${BASE_URL}/properties/${id}`).then(handleResponse);

export const fetchMyProperties = () =>
  fetch(`${BASE_URL}/properties/my`, { headers: authHeaders() }).then(handleResponse);

export const createProperty = (data) =>
  fetch(`${BASE_URL}/properties`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(data),
  }).then(handleResponse);

export const updateProperty = (id, data) =>
  fetch(`${BASE_URL}/properties/${id}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(data),
  }).then(handleResponse);

export const deleteProperty = (id) =>
  fetch(`${BASE_URL}/properties/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  }).then(handleResponse);

export const approveProperty = (id, status) =>
  fetch(`${BASE_URL}/properties/${id}/approve`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify({ status }),
  }).then(handleResponse);

// ─── BOOKINGS ────────────────────────────────────────────────────────────────
export const createBooking = (data) =>
  fetch(`${BASE_URL}/bookings`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(data),
  }).then(handleResponse);

export const fetchMyBookings = () =>
  fetch(`${BASE_URL}/bookings/mybookings`, { headers: authHeaders() }).then(handleResponse);

export const fetchAgentBookings = () =>
  fetch(`${BASE_URL}/bookings/agent`, { headers: authHeaders() }).then(handleResponse);

export const updateBookingStatus = (id, status) =>
  fetch(`${BASE_URL}/bookings/${id}/status`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify({ status }),
  }).then(handleResponse);

// ─── PAYMENTS ────────────────────────────────────────────────────────────────
export const processPayment = (data) =>
  fetch(`${BASE_URL}/payments`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(data),
  }).then(handleResponse);

export const fetchMyPayments = () =>
  fetch(`${BASE_URL}/payments/mypayments`, { headers: authHeaders() }).then(handleResponse);

// ─── REVIEWS ─────────────────────────────────────────────────────────────────
export const fetchPropertyReviews = (propertyId) =>
  fetch(`${BASE_URL}/reviews/${propertyId}`).then(handleResponse);

export const createReview = (data) =>
  fetch(`${BASE_URL}/reviews`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(data),
  }).then(handleResponse);

// ─── MESSAGES ────────────────────────────────────────────────────────────────
export const fetchMyMessages = () =>
  fetch(`${BASE_URL}/messages`, { headers: authHeaders() }).then(handleResponse);

export const sendMessage = (data) =>
  fetch(`${BASE_URL}/messages`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(data),
  }).then(handleResponse);

// ─── MAINTENANCE ─────────────────────────────────────────────────────────────
export const createMaintenanceRequest = (data) =>
  fetch(`${BASE_URL}/maintenance`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(data),
  }).then(handleResponse);

export const fetchMyMaintenance = () =>
  fetch(`${BASE_URL}/maintenance/my`, { headers: authHeaders() }).then(handleResponse);

export const fetchOwnerMaintenance = () =>
  fetch(`${BASE_URL}/maintenance/owner`, { headers: authHeaders() }).then(handleResponse);

export const fetchPropertyMaintenance = (propertyId) =>
  fetch(`${BASE_URL}/maintenance/property/${propertyId}`, { headers: authHeaders() }).then(handleResponse);

// ─── USERS (Admin & Me) ───────────────────────────────────────────────────────────
export const fetchUsers = () =>
  fetch(`${BASE_URL}/users`, { headers: authHeaders() }).then(handleResponse);

export const fetchMyFavorites = () =>
  fetch(`${BASE_URL}/users/favorites`, { headers: authHeaders() }).then(handleResponse);

export const toggleFavorite = (propertyId) =>
  fetch(`${BASE_URL}/users/favorites/${propertyId}`, {
    method: 'POST',
    headers: authHeaders(),
  }).then(handleResponse);

export const fetchMyDocuments = () =>
  fetch(`${BASE_URL}/users/documents`, { headers: authHeaders() }).then(handleResponse);

export const updateUser = (id, data) =>
  fetch(`${BASE_URL}/users/${id}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(data),
  }).then(handleResponse);

export const deleteUser = (id) =>
  fetch(`${BASE_URL}/users/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  }).then(handleResponse);

// ─── ANALYTICS ───────────────────────────────────────────────────────────────
export const fetchAdminStats = () =>
  fetch(`${BASE_URL}/analytics/admin`, { headers: authHeaders() }).then(handleResponse);

export const fetchOwnerStats = () =>
  fetch(`${BASE_URL}/analytics/owner`, { headers: authHeaders() }).then(handleResponse);

export const fetchAgentStats = () =>
  fetch(`${BASE_URL}/analytics/agent`, { headers: authHeaders() }).then(handleResponse);

// ─── AUDIT LOGS ──────────────────────────────────────────────────────────────
export const fetchAuditLogs = () =>
  fetch(`${BASE_URL}/audit`, { headers: authHeaders() }).then(handleResponse);
