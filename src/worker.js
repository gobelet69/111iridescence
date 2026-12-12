import adminApp from "./apps/admin.js";
import { getApp } from "./data/apps.ts";
import { normalizeRelease, unavailableRelease } from "./lib/releases.ts";

const INTERNAL_PORTAL_PREFIX = "/_portal";
const ADMIN_PREFIX = "/admin";
const RELEASE_API_PREFIX = "/api/releases";
const RETIRED_PUBLIC_ROOTS = Object.freeze(["/blog", "/tags", "/projets"]);
const RETIRED_APP_PATH = /^\/(fr\/)?apps\/(?:iridescence-installer|mass-print|resource-guard)\/?$/;
const PUBLIC_NOT_FOUND_PATH = /^\/(fr\/)?404(?:\/|\.html)?$/;
const LEGACY_ROOTS = Object.freeze([
  "/auth", "/converter", "/courses", "/dashboard", "/editor", "/feed",
  "/habits", "/pdf", "/todo", "/vault",
]);
export const PROTECTION_DECODE_LIMITS = Object.freeze({ passes: 8, length: 32 * 1024 });

function hasPathPrefix(pathname, prefix) {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

function isHexPair(value, index) {
  return index + 1 < value.length
    && /[0-9a-f]/i.test(value[index])
    && /[0-9a-f]/i.test(value[index + 1]);
}

function printableAsciiCharacter(hexByte) {
  const value = Number.parseInt(hexByte, 16);
  return value >= 0x20 && value <= 0x7e ? String.fromCharCode(value) : null;
}

function decodeProtectionPercentLayer(pathname) {
  let decoded = "";
  let changed = false;
  for (let index = 0; index < pathname.length;) {
    if (pathname[index] !== "%" || !isHexPair(pathname, index + 1)) {
      decoded += pathname[index];
      index += 1;
      continue;
    }

    // `%25252561` is the normal shape produced by repeatedly encoding `%61`.
    // Collapse that chain in this single scan so nesting depth cannot turn the
    // guard into repeated whole-string work. Controls stay encoded because URL
    // reparsing would otherwise erase them and manufacture a protected root.
    let byteIndex = index + 1;
    while (pathname.slice(byteIndex, byteIndex + 2).toLowerCase() === "25") byteIndex += 2;
    const nestedPercent = byteIndex > index + 1;
    const character = isHexPair(pathname, byteIndex)
      ? printableAsciiCharacter(pathname.slice(byteIndex, byteIndex + 2))
      : null;

    if (character !== null) {
      decoded += character;
      index = byteIndex + 2;
      changed = true;
    } else if (nestedPercent) {
      decoded += "%";
      index = byteIndex;
      changed = true;
    } else {
      decoded += pathname.slice(index, index + 3);
      index += 3;
    }
  }
  return { decoded, changed };
}

function canonicalProtectionPathname(pathname) {
  const segments = [];
  // ASSETS canonicalizes repeated separators before later redirect/decoding
  // steps. Do the same before resolving dot segments; reversing this order
  // changes which segment `..` removes.
  for (const segment of pathname.replace(/\\/g, "/").split("/")) {
    if (segment === "" || segment === ".") continue;
    if (segment === "..") segments.pop();
    else segments.push(segment.toLowerCase());
  }
  return `/${segments.join("/")}`;
}

function plausiblyEncodedProtectedPath(pathname) {
  if (!pathname.includes("%")) return false;
  const preview = canonicalProtectionPathname(decodeProtectionPercentLayer(pathname).decoded);
  if (isProtectedPath(preview)) return true;

  const routeClues = [...LEGACY_ROOTS, INTERNAL_PORTAL_PREFIX].map((root) => root.slice(1));
  const firstSegment = preview.toLowerCase().split("/", 2)[1] ?? "";
  return routeClues.some((clue) => {
    let clueIndex = 0;
    let index = 0;
    while (index < firstSegment.length && clueIndex < clue.length) {
      if (firstSegment[index] === clue[clueIndex]) {
        clueIndex += 1;
        index += 1;
      } else if (firstSegment[index] === "%") {
        const character = isHexPair(firstSegment, index + 1)
          ? printableAsciiCharacter(firstSegment.slice(index + 1, index + 3))
          : null;
        if (character === clue[clueIndex]) clueIndex += 1;
        else if (character !== "%") return false;
        index += character === null ? 1 : 3;
      } else {
        return false;
      }
    }
    return clueIndex === clue.length && index === firstSegment.length;
  });
}

function isProtectedPath(pathname) {
  return hasPathPrefix(pathname, INTERNAL_PORTAL_PREFIX) || isRemovedLegacyPath(pathname);
}

export function inspectProtectedPath(pathname) {
  let candidate = canonicalProtectionPathname(pathname);
  const maximumPasses = pathname.length > PROTECTION_DECODE_LIMITS.length ? 1 : PROTECTION_DECODE_LIMITS.passes;
  let exhausted = false;

  for (let iteration = 0; iteration < maximumPasses; iteration += 1) {
    const { decoded, changed } = decodeProtectionPercentLayer(candidate);
    if (!changed) return { blocked: isProtectedPath(candidate), decodePasses: iteration + 1 };
    candidate = canonicalProtectionPathname(decoded);
    exhausted = iteration === maximumPasses - 1;
  }

  return {
    blocked: isProtectedPath(candidate) || exhausted && plausiblyEncodedProtectedPath(candidate),
    decodePasses: maximumPasses,
  };
}

function isRemovedLegacyPath(pathname) {
  return LEGACY_ROOTS.some((prefix) => hasPathPrefix(pathname, prefix));
}

async function publicNotFound(request, env, pathname = "/404.html") {
  const notFoundUrl = new URL(pathname, request.url);
  const headers = new Headers();
  for (const name of ["accept", "accept-language"]) {
    const value = request.headers.get(name);
    if (value !== null) headers.set(name, value);
  }
  const assetResponse = await env.ASSETS.fetch(new Request(notFoundUrl, { headers }));
  return new Response(request.method === "HEAD" ? null : assetResponse.body, {
    status: 404,
    statusText: "Not Found",
    headers: assetResponse.headers,
  });
}

function redirectLegacyPortal(request) {
  const source = new URL(request.url);
  const suffix = source.pathname.slice('/portail'.length) || '/';
  const target = new URL('https://portail.111iridescence.org/');
  target.pathname = suffix;
  target.search = source.search;
  return new Response(null, {
    status: 308,
    headers: {
      Location: target.href,
      'Set-Cookie': 'sess=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0',
    },
  });
}

function isRetiredPublicPath(pathname) {
  return pathname === "/rss.xml"
    || RETIRED_PUBLIC_ROOTS.some((prefix) => hasPathPrefix(pathname, prefix));
}

function redirectRetiredPublicRoute(request) {
  const source = new URL(request.url);
  const target = new URL("/fr/apps", source.origin);
  target.search = source.search;
  return new Response(null, {
    status: 308,
    headers: { Location: target.href },
  });
}

function isHistoricalFrenchAboutPath(pathname) {
  return pathname === "/a-propos" || pathname === "/a-propos/";
}

function redirectHistoricalFrenchAbout(request) {
  const source = new URL(request.url);
  const target = new URL("/fr/a-propos", source.origin);
  target.search = source.search;
  return new Response(null, {
    status: 308,
    headers: { Location: target.href },
  });
}

function releaseJson(request, payload, status = 200) {
  const cacheControl = payload?.available === false
    ? "public, max-age=10, s-maxage=10"
    : "public, max-age=300, s-maxage=300";
  const headers = new Headers({
    "Cache-Control": cacheControl,
    "Content-Type": "application/json; charset=utf-8",
    "X-Content-Type-Options": "nosniff",
  });
  return new Response(request.method === "HEAD" ? null : JSON.stringify(payload), {
    status,
    headers,
  });
}

export async function handleReleaseRequest(request, githubFetch = fetch, env = {}) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return releaseJson(request, { error: "Method not allowed" }, 405);
  }

  const pathname = new URL(request.url).pathname;
  const slug = pathname.slice(`${RELEASE_API_PREFIX}/`.length);
  if (!slug || slug.includes("/")) return releaseJson(request, { error: "Unknown app" }, 404);

  let app;
  try {
    app = getApp(slug);
  } catch {
    return releaseJson(request, { error: "Unknown app" }, 404);
  }

  try {
    const headers = new Headers({
      Accept: "application/vnd.github+json",
      "User-Agent": "111iridescence.org",
      "X-GitHub-Api-Version": "2022-11-28",
    });
    const token = env?.GITHUB_CONTENT_TOKEN || env?.GITHUB_TOKEN;
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    const response = await githubFetch(`https://api.github.com/repos/${app.repository}/releases/latest`, {
      headers,
    });
    if (!response.ok) return releaseJson(request, unavailableRelease(app));
    return releaseJson(request, normalizeRelease(app, await response.json()));
  } catch {
    return releaseJson(request, unavailableRelease(app));
  }
}

function responseForMethod(request, response) {
  if (request.method !== "HEAD") return response;
  return new Response(null, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
}

export async function handleCachedReleaseRequest(request, options = {}) {
  const githubFetch = options.githubFetch ?? fetch;
  const cache = options.cache ?? globalThis.caches?.default;
  const env = options.env ?? {};

  if (request.method !== "GET" && request.method !== "HEAD") {
    return handleReleaseRequest(request, githubFetch, env);
  }

  const cacheUrl = new URL(request.url);
  cacheUrl.search = "";
  cacheUrl.hash = "";
  const cacheKey = new Request(cacheUrl, { method: "GET" });

  const bypassCache = request.headers.get("cache-control") === "no-cache"
    || request.headers.get("pragma") === "no-cache";

  if (cache && !bypassCache) {
    try {
      const cached = await cache.match(cacheKey);
      if (cached) {
        const dateHeader = cached.headers.get("date");
        const ageMs = dateHeader ? Date.now() - new Date(dateHeader).getTime() : 0;
        if (!dateHeader || ageMs < 300_000) {
          return responseForMethod(request, cached);
        }
      }
    } catch {
      // Release discovery must remain available if the edge cache is degraded.
    }
  }

  const response = await handleReleaseRequest(new Request(request, { method: "GET" }), githubFetch, env);
  if (cache && response.status === 200) {
    const cacheWrite = cache.put(cacheKey, response.clone()).catch(() => undefined);
    if (typeof options.waitUntil === "function") options.waitUntil(cacheWrite);
    else await cacheWrite;
  }

  return responseForMethod(request, response);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname.startsWith(`${RELEASE_API_PREFIX}/`)) {
      return handleCachedReleaseRequest(request, {
        cache: globalThis.caches?.default,
        waitUntil: (promise) => ctx.waitUntil(promise),
        env,
      });
    }
    if (url.pathname === `${ADMIN_PREFIX}/client.js`) {
      return env.ASSETS.fetch(request);
    }
    if (hasPathPrefix(url.pathname, ADMIN_PREFIX)) {
      return adminApp.fetch(request, env, ctx);
    }
    if (inspectProtectedPath(url.pathname).blocked) {
      return publicNotFound(request, env);
    }
    if (url.pathname === '/portail' || url.pathname.startsWith('/portail/')) {
      return redirectLegacyPortal(request);
    }
    if (isHistoricalFrenchAboutPath(url.pathname)) {
      return redirectHistoricalFrenchAbout(request);
    }
    if (isRetiredPublicPath(url.pathname)) {
      return redirectRetiredPublicRoute(request);
    }
    const retiredApp = url.pathname.match(RETIRED_APP_PATH);
    if (retiredApp) {
      const catalogue = retiredApp[1] ? '/fr/apps' : '/apps';
      return Response.redirect(new URL(catalogue + url.search, url.origin), 308);
    }
    const explicitNotFound = url.pathname.match(PUBLIC_NOT_FOUND_PATH);
    if (explicitNotFound) {
      return publicNotFound(request, env, explicitNotFound[1] ? '/fr/404/' : '/404.html');
    }
    const response = await env.ASSETS.fetch(request);
    if (response.status === 404 && hasPathPrefix(url.pathname, '/fr')) {
      return publicNotFound(request, env, '/fr/404/');
    }
    return response;
  },
};
