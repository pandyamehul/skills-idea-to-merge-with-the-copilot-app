const slugPattern = /^mona-[0-9A-Za-z]{4}$/;

export function normalizeUrl(value) {
  if (typeof value !== 'string') return null;

  const input = value.trim();
  if (!input) return null;

  let candidate;
  if (input.startsWith('//')) {
    candidate = `https:${input}`;
  } else if (/^https?:\/\//i.test(input)) {
    candidate = input;
  } else if (/^[a-z][a-z\d+.-]*:\/\//i.test(input)) {
    return null;
  } else {
    candidate = `https://${input}`;
  }

  try {
    const url = new URL(candidate);
    if ((url.protocol !== 'http:' && url.protocol !== 'https:') || !url.hostname) {
      return null;
    }
    return candidate;
  } catch {
    return null;
  }
}

export function loadBookmarks(serialized) {
  try {
    if (typeof serialized !== 'string' || serialized.length === 0) return [];

    const stored = JSON.parse(serialized);
    if (!Array.isArray(stored)) return [];

    return stored.flatMap((item) => {
      if (
        item === null ||
        typeof item !== 'object' ||
        Array.isArray(item) ||
        typeof item.url !== 'string' ||
        normalizeUrl(item.url) !== item.url ||
        typeof item.slug !== 'string' ||
        !slugPattern.test(item.slug)
      ) {
        return [];
      }

      return [{ url: item.url, slug: item.slug }];
    });
  } catch {
    return [];
  }
}

export function formatBookmark({ url, slug }) {
  return `${url} :: ${slug}`;
}
