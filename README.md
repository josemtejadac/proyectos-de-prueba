# Proyectos de prueba

Páginas de demostración: experimentos de diseño web, 3D y animación con scroll.
Se publican solas en Cloudflare Pages con cada push a `main`.

## Demos

- **NOCTA** (`/index.html`): sitio cinematográfico de una marca ficticia de autos de lujo
  entregados de noche. Con el scroll, una cámara 3D cae desde lo alto de una ciudad nocturna
  generada por código, recorre la avenida entre estelas de luz y termina en un showroom con
  autos 3D bajo focos. Hecho con Three.js (WebGL), sin fotos ni videos: todo se dibuja en el
  navegador.

Las demos nuevas van en su propia carpeta (por ejemplo `/otra-demo/index.html`).

## Notas

- `sw.js` solo existe para limpiar el service worker que dejó la app anterior en los teléfonos
  que la habían abierto; se da de baja solo.
- `_headers` define las cabeceras de seguridad (permite scripts de cdn.jsdelivr.net, cdnjs y unpkg,
  y fuentes de Google Fonts).
