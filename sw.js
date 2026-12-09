// Este sitio ya no usa service worker. Los teléfonos que abrieron la app anterior (Abstracta)
// tienen uno instalado: este archivo lo reemplaza, borra sus cachés, se da de baja y recarga la
// página para que muestre el contenido nuevo.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key);
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach(client => client.navigate(client.url));
  })());
});
