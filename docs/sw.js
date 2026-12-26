/* GENOME public browser workspace: static offline shell only.
 * Update browser/release.txt whenever a deployed shell changes so a new complete offline
 * snapshot can install. Online requests always use the live site.
 */
'use strict';

const RELEASE = 'atlas-full-width-move-evidence-1';
const scope = new URL(self.registration.scope);
const CACHE_PREFIX = 'genome-browser-shell:' + encodeURIComponent(scope.pathname) + ':';
const CACHE_NAME = CACHE_PREFIX + RELEASE;
const shell = [
  "index.html",
  "engineering.html",
  "genome.svg",
  "manifest.webmanifest",
  "icons/genome-192.png",
  "icons/genome-512.png",
  "pdfjs/LICENSE",
  "pdfjs/pdf.min.mjs",
  "pdfjs/pdf.worker.min.mjs"
];
const staticURLs = new Set(shell.map(relative => new URL(relative, scope).href));
const indexURL = new URL('index.html', scope).href;

function shellURL(request) {
  if (request.method !== 'GET' || request.headers.has('authorization') ||
      request.headers.has('range')) return null;
  const url = new URL(request.url);
  if (url.origin !== scope.origin || url.search) return null;
  // A fragment is a client-side route, never part of the cached request.
  if (request.mode === 'navigate') url.hash = '';
  if (url.hash) return null;
  if (url.href === scope.href) return indexURL;
  return staticURLs.has(url.href) ? url.href : null;
}

function validShellResponse(response, url) {
  return !!response && response.status === 200 && response.type === 'basic' && response.url === url;
}

async function snapshotComplete() {
  if (!await caches.has(CACHE_NAME)) return false;
  const saved = await caches.open(CACHE_NAME);
  const keys = await saved.keys();
  if (keys.length !== staticURLs.size || keys.some(request => !staticURLs.has(request.url))) return false;
  const complete = await Promise.all([...staticURLs].map(async url => {
    const response = await saved.match(url);
    if (!validShellResponse(response, url)) return false;
    if (url !== indexURL) return true;
    try { return await matchesShell(response); } catch { return false; }
  }));
  return complete.every(Boolean);
}

class ReleaseMismatch extends Error {}

async function matchesShell(response) {
  const html = await response.clone().text();
  const markers = [...html.matchAll(/^\s*const expectedRelease = '([^'\r\n]+)';\s*$/gm)];
  return markers.length === 1 && markers[0][1] === RELEASE;
}

async function installSnapshot(signal) {
  // CacheStorage can be evicted after activation. Worker readiness alone never
  // establishes that a complete offline copy still exists.
  if (await snapshotComplete()) return;
  const responses = [];
  for (const url of staticURLs) {
    const response = await fetch(url, {
      credentials: 'omit',
      cache: 'reload',
      redirect: 'error',
      ...(signal ? {signal} : {})
    });
    if (!validShellResponse(response, url)) {
      throw new Error('A GENOME offline shell file is unavailable.');
    }
    // The page and worker can both predate the current network deployment.
    if (url === indexURL && !await matchesShell(response)) {
      throw new ReleaseMismatch('Reopen GENOME online to prepare the new release.');
    }
    responses.push([url, response]);
  }
  // Only this release's incomplete cache is replaced. Prior releases remain
  // available until a complete new snapshot activates successfully.
  await caches.delete(CACHE_NAME);
  const cache = await caches.open(CACHE_NAME);
  try {
    // put() waits for each response body; a failed body must not leave a copy
    // which a later readiness check could mistake for a complete snapshot.
    for (const [url, response] of responses) await cache.put(url, response);
    if (!await snapshotComplete()) throw new Error('The GENOME offline copy is incomplete.');
  } catch (error) {
    await caches.delete(CACHE_NAME);
    throw error;
  }
}

let repairing = null;
function repairSnapshot() {
  if (!repairing) {
    repairing = (async () => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 15000);
      try {
        await installSnapshot(controller.signal);
        return await snapshotComplete();
      } finally {
        clearTimeout(timer);
      }
    })().finally(() => { repairing = null; });
  }
  return repairing;
}

self.addEventListener('install', event => {
  event.waitUntil(installSnapshot().then(()=>self.skipWaiting()));
  // A completed update waits for the previous application tabs to close.
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    if (!await snapshotComplete()) throw new Error('The GENOME offline copy is incomplete.');
    for (const key of await caches.keys()) {
      if (key !== CACHE_NAME && key.startsWith(CACHE_PREFIX)) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  const type = event.data && event.data.type;
  const port = event.ports && event.ports[0];
  if (!port || !['GENOME_OFFLINE_STATUS', 'GENOME_OFFLINE_REPAIR'].includes(type)) return;
  event.waitUntil((async () => {
    let ready = false, updateRequired = false;
    try {
      ready = type === 'GENOME_OFFLINE_REPAIR' ?
        event.data.release === RELEASE && await repairSnapshot() : await snapshotComplete();
    } catch (error) {
      updateRequired = error instanceof ReleaseMismatch;
    }
    port.postMessage({type: 'GENOME_OFFLINE_STATUS', release: RELEASE, ready, updateRequired});
  })());
});

async function liveOrOffline(request, canonicalURL) {
  try {
    // Never hide an HTTP error or removed page behind an older cached copy.
    const isDocument = request.mode === 'navigate' ||
      canonicalURL === indexURL || canonicalURL === new URL('engineering.html', scope).href;
    return await fetch(request, isDocument ? {cache: 'reload'} : undefined);
  } catch (networkError) {
    if (await snapshotComplete()) {
      const cache = await caches.open(CACHE_NAME);
      const snapshot = await cache.match(canonicalURL);
      if (snapshot) return snapshot;
    }
    if (request.mode === 'navigate') {
      return new Response('Open GENOME online once to prepare the offline workspace.', {
        status: 503,
        headers: {'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store'}
      });
    }
    throw networkError;
  }
}

self.addEventListener('fetch', event => {
  const canonicalURL = shellURL(event.request);
  if (canonicalURL) event.respondWith(liveOrOffline(event.request, canonicalURL));
});
