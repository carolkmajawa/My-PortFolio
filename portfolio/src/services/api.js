// src/services/api.js
//
// Low-level HTTP client. Vue CLI uses webpack → env vars come from
// process.env.VUE_APP_*. For production, only the API base URL is exposed;
// no secrets ever ship to the browser.

const API_URL = process.env.VUE_APP_API_URL || "";

export const isRemote = () => API_URL !== "";

async function request(method, path, body) {
  if (!isRemote()) {
    throw new Error("Remote API not configured (VUE_APP_API_URL is empty)");
  }

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      // Add auth here later: "Authorization": `Bearer ${getToken()}`,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`API ${method} ${path} failed: ${res.status} ${text}`);
  }

  if (res.status === 204) return null;
  return res.json();
}

export const api = {
  get:    (path)       => request("GET",    path),
  post:   (path, body) => request("POST",   path, body),
  put:    (path, body) => request("PUT",    path, body),
  patch:  (path, body) => request("PATCH",  path, body),
  delete: (path)       => request("DELETE", path),
};