const BASE_URL = "http://localhost:3000/api"; // the API address, change it only here

interface RequestOptions { // what a call can pass besides the path
  method?: "GET" | "POST" | "PUT" | "DELETE"; // HTTP method, GET by default
  body?: unknown; // any data to send, turned into JSON below
}

export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> { // T = the type we expect back
  const response = await fetch(`${BASE_URL}${path}`, { // send the HTTP request
    method: options.method ?? "GET", // the method, or GET
    headers: { "Content-Type": "application/json" }, // tell the server our body is JSON
    body: options.body ? JSON.stringify(options.body) : undefined, // object → JSON text (HTTP sends text)
  });

  if (!response.ok) { // ok is true only for status 200–299
    const error = await response.json().catch(() => ({})); // try to read the server's error message
    throw new Error(error.error || `HTTP ${response.status}`); // throw so the caller can show it
  }

  if (response.status === 204) return null as T; // 204 has no body, nothing to parse
  return response.json() as Promise<T>; // JSON text → object, typed as T
}
