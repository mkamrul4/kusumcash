self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => new Response('অফলাইন আছেন। ইন্টারনেট সংযোগ চেক করুন।', {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    }))
  );
});
