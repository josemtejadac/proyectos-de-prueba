# Proyectos de prueba

Páginas de demostración: experimentos de diseño web, 3D y animación con scroll.
Se publican solas en Cloudflare Pages con cada push a `main`.

## Demos

- **PULPA** (`/`): marca ficticia de batidos. Un vaso de vidrio 3D que refracta lo que tiene
  detrás, con batido marmoleado, crema montada en espiral, bombilla, gotas de condensación y frutas
  3D en órbita (frutillas, plátano, mango, maracuyá, kiwi, arándanos, frambuesas, cacao, hielo).
  Con el scroll cambia de sabor con salpicaduras, se desarma para mostrar los ingredientes, se
  licúa con un remolino y termina en un armador de batidos que cambia el vaso en vivo.
  Three.js (módulos ES) con postprocesado (bloom) y scroll suave con Lenis.
- **NOCTA** (`/nocta/`): marca ficticia de autos de lujo entregados de noche. La cámara cae desde
  lo alto de una ciudad nocturna generada por código, recorre la avenida entre estelas de luz y
  termina en un showroom con autos 3D.

Todo se dibuja en el navegador: sin fotos ni videos. Las demos nuevas van en su propia carpeta
(por ejemplo `/otra-demo/index.html`).

## Notas

- `sw.js` solo existe para limpiar el service worker que dejó una app anterior en los teléfonos
  que la habían abierto; se da de baja solo.
- `_headers` define las cabeceras de seguridad (permite scripts de cdn.jsdelivr.net, cdnjs y unpkg,
  y fuentes de Google Fonts).
