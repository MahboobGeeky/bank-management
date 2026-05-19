const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    let message = "Request failed";
    try {
      const body = await response.json();
      message = body.message || message;
    } catch {
      message = response.statusText || message;
    }
    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }

  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

export const bankApi = {
  getAccounts: () => request("/accounts"),
  createAccount: (payload) =>
    request("/accounts", { method: "POST", body: JSON.stringify(payload) }),
  updateAccount: (id, payload) =>
    request(`/accounts/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deleteAccount: (id) => request(`/accounts/${id}`, { method: "DELETE" }),
  deposit: (id, payload) =>
    request(`/accounts/${id}/deposit`, { method: "POST", body: JSON.stringify(payload) }),
  withdraw: (id, payload) =>
    request(`/accounts/${id}/withdraw`, { method: "POST", body: JSON.stringify(payload) }),
  transfer: (payload) =>
    request("/transfers", { method: "POST", body: JSON.stringify(payload) }),
  getRecentTransactions: () => request("/transactions/recent"),
};
