import { getAuth } from "firebase/auth";

/**
 * Makes an authenticated API request using Firebase ID token
 * @param {string} endpoint - API route, e.g., "/data"
 * @param {string} method - HTTP method (GET, POST, PUT, DELETE)
 * @param {object|null} body - Request body for POST/PUT
 */
export async function apiRequest(endpoint, method = "GET", body = null) {
  const auth = getAuth();
  const user = auth.currentUser;

  const headers = {
    "Content-Type": "application/json",
  };

  // Attach Firebase ID token if user is logged in
  if (user) {
    const idToken = await user.getIdToken();
    headers["Authorization"] = `Bearer ${idToken}`;
  }

  const options = {
    method,
    headers,
    credentials: "include", // optional, for cookies if needed
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  try {
    const baseURL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
    const res = await fetch(`${baseURL}${endpoint}`, options);

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || `Request failed: ${res.status}`);
    }

    return await res.json();
  } catch (err) {
    console.error("API Error:", err.message);
    throw err;
  }
}
