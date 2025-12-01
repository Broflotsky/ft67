export async function http<T>(
  input: RequestInfo,
  init: RequestInit
): Promise<T> {
  const res = await fetch(input, {
    ...init,
    headers: {
      "Content-type": "application/json",
      ...(init?.headers || {}),
    },
  });

  if (!res.ok) {
    throw new Error(`HTTP error with error message: ${res.status}`);
  }

  return res.json() as Promise<T>;
}
