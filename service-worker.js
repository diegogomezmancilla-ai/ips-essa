const CACHE_NAME = "ips-essa-v4";

const urlsToCache = [
    "./",
    "./index.html",
    "./styles.css",
    "./app.js",
    "./manifest.json",
    "./logoApp.png",
    "./logoStart.png",
    "./logoRun.png"
];

// INSTALAR SERVICE WORKER
self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(urlsToCache))
            .then(() => self.skipWaiting())
    );
});

// ACTIVAR Y ELIMINAR CACHÉS ANTERIORES
self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys
                    .filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            )
        ).then(() => self.clients.claim())
    );
});

// PRIMERO INTERNET, DESPUÉS CACHÉ
self.addEventListener("fetch", event => {

    if (event.request.method !== "GET") return;

    const url = new URL(event.request.url);

    // Solo archivos de nuestra aplicación
    if (url.origin !== self.location.origin) return;

    event.respondWith(
        fetch(event.request, { cache: "no-cache" })
            .then(response => {

                if (response.ok) {
                    const copia = response.clone();

                    event.waitUntil(
                        caches.open(CACHE_NAME)
                            .then(cache =>
                                cache.put(event.request, copia)
                            )
                    );
                }

                return response;
            })
            .catch(async () => {
                const respuesta = await caches.match(event.request);

                if (respuesta) return respuesta;

                return Response.error();
            })
    );
});

