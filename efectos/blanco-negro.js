/** BLANCO Y NEGRO — la cámara pasa a escala de grises y recupera el color. */
// Los parámetros pueden venir de fuera (órdenes, Claude): números y colores se validan aquí también.
const num = (v, d, a, b) => { const n = Number(v); return Number.isFinite(n) ? Math.min(b, Math.max(a, n)) : d; };

export default {
  id: 'blanco-negro',
  nombre: 'Blanco y negro',
  name: 'Black and white',
  autor: 'codeash007',
  descripcion: 'Pasa la cámara a blanco y negro durante un momento y recupera el color.',
  description: 'Fades the camera to black and white for a moment, then restores the color.',
  capa: 'camara',
  durPorDefecto: 2,
  params: {
    intensidad: { tipo: 'numero', defecto: 1, min: 0.2, max: 1, descripcion: 'Intensidad del blanco y negro' },
  },
  html(e, ctx) {
    const intensidad = num(e.params.intensidad, 1, 0.2, 1);
    const t = ctx.r3(e.t), d = Math.max(0.5, e.dur);
    const salida = Math.min(0.25, d / 2);
    const fin = ctx.r3(t + d - salida);
    return {
      js: `tl.fromTo('${ctx.cam}', { filter: 'grayscale(0)' }, { filter: 'grayscale(${intensidad})', duration: 0.25, ease: 'power1.out', immediateRender: false }, ${t});\ntl.to('${ctx.cam}', { filter: 'grayscale(0)', duration: ${ctx.r3(salida)}, ease: 'power1.in' }, ${fin});`,
    };
  },
};
