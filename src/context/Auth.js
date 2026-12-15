import { createContext } from "react";

// Docs : https://developer.mozilla.org/en-US/docs/Web/API/Headers#examples
export const fetchWithAuth = (url, options = {}) => {
  const token = localStorage.getItem("access_token");

  if (!token) {
    throw new Error("Session absente. Reconnecte-toi.");
  }

  const headers = new Headers(options.headers);
  headers.set("Authorization", `Bearer ${token}`);

  return fetch(url, { ...options, headers });
}

export const AuthContext = createContext(null);