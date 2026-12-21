/* GENOME public browser workspace: static offline shell only.
 * Bump RELEASE whenever a deployed shell changes so a new complete offline
 * snapshot can install. Online requests always use the live site.
 */
'use strict';

const RELEASE = '96aeafd-pwa-1';
const scope = new URL(self.registration.scope);
const CACHE_PREFIX = 'genome-browser-shell:' + encodeURIComponent(scope.pathname) + ':';
const CACHE_NAME = CACHE_PREFIX + RELEASE;
const shell = [
  'index.html',
  'engineering.html',
  'genome.svg',
  'manifest.webmanifest',
  'icons/genome-192.png',
  'icons/genome-512.png',
  'pdfjs/LICENSE',
  'pdfjs/pdf.min.mjs',
  'pdfjs/pdf.worker.min.mjs'
];
const staticURLs = new Set(shell.map(relative => new URL(relative, scope).href));
const indexURL = new URL('index.html', scope).href;

function shellURL(request) {
  if (request.method !== 'GET' || request.headers.has('authorization') ||
      request.headers.has('range')) return null;
  const url = new URL(request.url);
  if (url.origin !== scope.origin || url.search || url.hash) return null;
  if (url.href === scope.href) return indexURL;
  return staticURLs.has(url.href) ? url.href : null;
}

async function installSnapshot() {
  const existing = await caches.has(CACHE_NAME);
  if (existing) {
    const saved = await caches.open(CACHE_NAME);
    const complete = await Promise.all(shell.map(relative => saved.match(new URL(relative, scope).href)));
    // Do not disturb a complete same-release snapshot if a browser reinstalls
    // this worker. The live site remains available through network-first reads.
    if (complete.every(Boolean)) return;
  }
  const responses = [];
  for (const url of staticURLs) {
    // These are fixed, anonymous, same-origin public releases. Requests made
    // by the workspace while exploring personal data never enter this cache.
    const response = await fetch(url, {
      credentials: 'omit',
      cache: 'reload',
      redirect: 'error'
    });
    if (response.status !== 200 || response.type !== 'basic' || response.url !== url) {
      throw new Error('A GENOME offline shell file is unavailable.');
    }
    responses.push([url, response]);
  }
  // Do not begin writing a snapshot until every shell response is available.
  const cache = await caches.open(CACHE_NAME);
  try {
    for (const [url, response] of responses) await cache.put(url, response);
  } catch (error) {
    if (!existing) await caches.delete(CACHE_NAME);
    throw error;
  }
}

self.addEventListener('install', event => {
  event.waitUntil(installSnapshot());
  // A completed update waits for the previous application tabs to close.
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key !== CACHE_NAME && key.startsWith(CACHE_PREFIX)) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

async function liveOrOffline(request, canonicalURL) {
  try {
    // Always retrieve live navigation guidance. An HTTP error is still an
    // online response: never hide a removed page behind an older cached copy.
    const isDocument = request.mode === 'navigate' ||
      canonicalURL === indexURL || canonicalURL === new URL('engineering.html', scope).href;
    return await fetch(request, isDocument ? {cache: 'reload'} : undefined);
  } catch (networkError) {
    const cache = await caches.open(CACHE_NAME);
    const snapshot = await cache.match(canonicalURL);
    if (snapshot) return snapshot;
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
