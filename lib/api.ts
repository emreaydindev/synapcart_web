import type { Locale } from "./locale";

const messages = {
  tr: {
    unreachable: "Sunucuya ulaşılamadı. İnternet bağlantını kontrol edip tekrar dene.",
    tooMany: "Çok fazla deneme yaptın. Lütfen biraz bekleyip tekrar dene.",
    serverDown: "Sunucu şu anda yanıt vermiyor. Lütfen birkaç dakika sonra tekrar dene.",
    generic: "Bir hata oluştu. Lütfen tekrar dene.",
  },
  en: {
    unreachable: "Couldn’t reach the server. Check your internet connection and try again.",
    tooMany: "Too many attempts. Please wait a little and try again.",
    serverDown: "The server isn’t responding right now. Please try again in a few minutes.",
    generic: "Something went wrong. Please try again.",
  },
};

/** A failed request with a message in the page's language. `status` is 0 when the server couldn't be reached. */
export class RequestError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

export const errorMessage = (err: unknown, locale: Locale) => (err instanceof RequestError ? err.message : messages[locale].generic);

/** POST JSON to the backend through the /api rewrite and return the body, or throw with its `detail`. */
export async function postJson<T extends { message?: string }>(path: string, body: unknown, locale: Locale): Promise<T> {
  const t = messages[locale];
  let res: Response;
  try {
    res = await fetch(path, {
      method: "POST",
      // The backend answers in this language.
      headers: { "Content-Type": "application/json", "Accept-Language": locale },
      body: JSON.stringify(body),
    });
  } catch {
    throw new RequestError(t.unreachable, 0);
  }

  const text = await res.text();
  let data: unknown = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    // Non-JSON body (a proxy error page).
  }

  if (!res.ok) {
    const detail = (data as { detail?: unknown } | null)?.detail;
    if (typeof detail === "string" && detail) throw new RequestError(detail, res.status);
    throw new RequestError(res.status === 429 ? t.tooMany : res.status >= 500 ? t.serverDown : t.generic, res.status);
  }
  return (data ?? {}) as T;
}
