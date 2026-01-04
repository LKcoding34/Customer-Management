const BASE = import.meta.env.VITE_API_BASE;

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Request failed');
  }
  return data;
}

export const api = {
  // Customers
  listCustomers: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return request(`/customers?${q}`);
  },
  createCustomer: (payload) => request('/customers', { method: 'POST', body: JSON.stringify(payload) }),
  getCustomer: (id) => request(`/customers/${id}`),
  updateCustomer: (id, payload) => request(`/customers/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteCustomer: (id) => request(`/customers/${id}`, { method: 'DELETE' }),
  // Addresses
  listAddresses: (customerId) => request(`/customers/${customerId}/addresses`),
  addAddress: (customerId, payload) =>
    request(`/customers/${customerId}/addresses`, { method: 'POST', body: JSON.stringify(payload) }),
  updateAddress: (addressId, payload) =>
    request(`/addresses/${addressId}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteAddress: (addressId) => request(`/addresses/${addressId}`, { method: 'DELETE' }),
};