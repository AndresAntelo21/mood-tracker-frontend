export async function api(path, { method = "GET", body, token } = {}) {
  let r;
  try {
    r = await fetch(
      (import.meta.env.VITE_API_BASE_URL ||
        (import.meta.env.PROD
          ? "https://mood-tracker-backend-navy.vercel.app"
          : "/backend")) + path,
      {
        method,
        headers: {
          ...(body ? { "Content-Type": "application/json" } : {}),
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
      },
    );
  } catch {
    throw new Error("Cannot connect to the server. Please try again.");
  }
  const data = await r.json().catch(() => ({}));
  if (!r.ok)
    throw new Error(
      Array.isArray(data.message)
        ? data.message.join(", ")
        : data.message || "Something went wrong",
    );
  return data;
}
