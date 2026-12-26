/** A failed request. `status` is 0 when the server couldn't be reached. `message` is Turkish. */
export class RequestError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

/** POST JSON to the backend through the /api rewrite and return `message`, or throw with `detail`. */
export async function postJson<T extends { message?: string }>(path: string, body: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new RequestError("Sunucuya ulaşılamadı. İnternet bağlantını kontrol edip tekrar dene.", 0);
  }

  const text = await res.text();
  let data: unknown = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    // Non-JSON body (proxy error page, cold-starting backend, …).
  }

  if (!res.ok) {
    const detail = (data as { detail?: unknown } | null)?.detail;
    if (typeof detail === "string" && detail) throw new RequestError(detail, res.status);
    if (res.status === 429) throw new RequestError("Çok fazla deneme yaptın. Lütfen biraz bekleyip tekrar dene.", res.status);
    if (res.status >= 500) throw new RequestError("Sunucu şu anda yanıt vermiyor. Lütfen birkaç dakika sonra tekrar dene.", res.status);
    throw new RequestError("Bir hata oluştu. Lütfen tekrar dene.", res.status);
  }
  return (data ?? {}) as T;
}
