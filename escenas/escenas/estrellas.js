/* ESTRELLAS: cinco estrellas que se encienden una a una, con una línea de texto debajo.
   Para reseñas, testimonios y "rated 4.8 by our clients".
   params: estrellas (0-5, se redondea y se recorta), texto. */
(function () {
  window.Escenas.escenas['estrellas'] = {
    nombre: 'Estrellas',
    name: 'Star rating',
    autor: 'backburner036-prog',
    descripcion: 'Cinco estrellas que se encienden una a una con un texto debajo. Para reseñas, testimonios y valoraciones de clientes.',
    description: 'Five stars that fill one by one, with a line of text under them. For reviews, testimonials and client ratings.',
    params: { estrellas: 4, texto: 'Loved by 2,000 people' },

    dibujar(api, t, p) {
      const { zona, pal, ease } = api;
      const S = zona.s;
      const R = S * 0.075;
      const paso = S * 0.18;
      const cy = zona.cy - S * 0.06;
      const n = Math.max(0, Math.min(5, Math.round(p.estrellas)));

      const puntos = (cx, r) => {
        const pts = [];
        for (let k = 0; k < 10; k++) {
          const ang = -Math.PI / 2 + (k * Math.PI) / 5;
          const rad = k % 2 === 0 ? r : r * 0.45;
          pts.push([cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad]);
        }
        return pts;
      };

      // las cinco primero apagadas
      const apagada = api.mix(pal.fondo, pal.tinta, 0.2);
      for (let i = 0; i < 5; i++) {
        const cx = zona.cx + (i - 2) * paso;
        api.poligono(puntos(cx, R), apagada, { id: 'estrella' + i });
      }

      // las encendidas entran con un pop, una a una
      for (let i = 0; i < n; i++) {
        const k = ease.back((t - (0.3 + i * 0.25)) / 0.4);
        if (k <= 0) continue;
        const cx = zona.cx + (i - 2) * paso;
        api.poligono(puntos(cx, R * k), pal.acento, { id: 'estrella' + i });
      }

      if (p.texto && t > 1.6) api.rotulo(p.texto, zona.cx, zona.y + zona.h * 0.8, S * 0.05);
    },
  };
})();
