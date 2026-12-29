import { TOKEN_KEY } from "./constants";

// the access token lives in localStorage
export function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

// small fetch wrapper for the Express API (proxied at /server)
// sends the token and throws an Error with the server message on failure
export async function api(path, { method = "GET", body, signal } = {}) {
  const token = getToken();
  const res = await fetch(`/server${path}`, {
    method,
    signal,
    headers: {
      ...(body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  let data = null;
  try {
    data = await res.json();
  } catch (error) {
    data = null;
  }

  if (!res.ok) {
    const err = new Error(data?.message || "Something went wrong");
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}
