/* La Casa: geometría, colores y luces de la maqueta.
   La usan dos programas: la página (para dibujarla) y el horno (herramientas/, para calcular la luz).
   Sede de Doral. Medidas en metros y ESTIMADAS a partir de un vídeo de Instagram grabado en el local. */

export const MEDIDAS = {
  lobby: { x0: -2.3, x1: 5.2, z0: 0, z1: 6.2, h: 3.4 },
  pasillo: { x0: -.8, x1: .8, z0: -10.3, z1: 0, h: 2.75 },
  suite: { x0: -5.2, x1: -.92, z0: -6.72, z1: -3.72, h: 2.75 }
};

export function construir(T) {
  var V2 = T.Vector2, V3 = T.Vector3, PI = Math.PI;
  var estado = 20261228;
  function azar() { estado = (estado + 0x6D2B79F5) | 0; var t = Math.imul(estado ^ (estado >>> 15), 1 | estado); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  function entre(a, b) { return a + (b - a) * azar(); }

  /* color sRGB, rugosidad 0-1, metal 0-1, patrón de la superficie */
  var P = { liso: 0, estuco: 1, baldosa: 2, madera: 3, rizo: 4, acanalado: 5, piedra: 6, luz: 7, corte: 8, terreno: 9, espejo: 10, hoja: 11, mimbre: 12, cortina: 13, placas: 14, pintura: 15 };
  var MAT = {
    estuco: [0xe4dfd5, .85, 0, P.estuco], cemento: [0xdcd7cd, .85, 0, P.estuco], liso: [0xf3f1ec, .9, 0, P.pintura], techo: [0xf2efea, .95, 0, P.liso], suelo: [0xe0d9ce, .1, 0, P.baldosa],
    muroSuite: [0xe9e5dc, .9, 0, P.pintura], placas: [0xf1f0ec, .95, 0, P.placas], blanco: [0xf4f2ec, .4, 0, P.liso], mate: [0xf0eee8, .5, 0, P.liso], cuarzo: [0xeae5da, .22, 0, P.piedra], mostrador: [0xd9c9b1, .8, 0, P.estuco],
    greige: [0xb0a596, .6, 0, P.madera], panel: [0xbdb6ab, .9, 0, P.liso], pata: [0xc3bcb1, .85, 0, P.estuco], acanalado: [0xdedad1, .6, 0, P.acanalado], roble: [0xc9a87f, .55, 0, P.madera], rizo: [0xe9e4da, .95, 0, P.rizo], cojin: [0xb7b2ae, .9, 0, P.liso],
    sabana: [0xf5f4f0, .95, 0, P.liso], manta: [0xeeede8, .95, 0, P.rizo], cuero: [0xa79a8b, .5, 0, P.liso], vela: [0xe2d3b8, .6, 0, P.liso], ambar: [0xa9783c, .2, 0, P.liso], cristal: [0xd9dfdc, .12, 0, P.liso],
    laton: [0xb98d4f, .28, 1, P.liso], aluminio: [0xcfcfcc, .35, .6, P.liso], negro: [0x1f1d1c, .42, 0, P.liso], oscuro: [0x3b3734, .55, 0, P.liso], pardo: [0x5a4a42, .4, 0, P.liso],
    corteza: [0x7d6a52, .9, 0, P.liso], hoja: [0x5f7044, .6, 0, P.hoja], hoja2: [0x7d8c5a, .6, 0, P.hoja], cortina: [0xf7f5f0, 1, 0, P.cortina],
    calida: [0xffe6c2, 1, 0, P.luz], blanca: [0xfff8ee, 1, 0, P.luz], fria: [0xf1f8f8, 1, 0, P.luz], dia: [0xf3f7fa, 1, 0, P.luz], corte: [0xc9c1b2, 1, 0, P.corte], fachada: [0xe0dbd1, .9, 0, P.estuco],
    terreno: [0xfaf7f1, 1, 0, P.terreno], espejo: [0xf2f2ee, .02, 1, P.espejo], libro: [0xd8cbb7, .8, 0, P.liso], libro2: [0x9a9488, .8, 0, P.liso]
  };

  var cubos = new Map(), parches = [], luces = [], pivotes = { fijo: [0, 0, 0] };
  var modo = { g: 'fijo', zona: 'casa', conf: 0 }, basto = 1; // basto > 1: menos detalle, para lo que solo se ve de lejos
  function con(m, f) { var a = modo; modo = Object.assign({}, a, m); f(); modo = a; }

  /* capa: 'opaca' | 'hojas' | 'vidrio' | 'rotulo:<nombre>' */
  function cubo(capa, mapa) {
    var k = [modo.g, modo.zona, modo.conf, capa, mapa ? 1 : 0].join('|');
    if (!cubos.has(k)) cubos.set(k, { clave: k, g: modo.g, zona: modo.zona, conf: modo.conf, capa: capa, mapa: !!mapa, pos: [], nor: [], col: [], pro: [], uv: [], parche: [], idx: [] });
    return cubos.get(k);
  }
  function mete(geo, mat, m, op) {
    op = op || {};
    var c = cubo(op.capa || 'opaca', op.parche !== undefined), d = MAT[mat], pv = pivotes[modo.g] || [0, 0, 0], base = c.pos.length / 3;
    if (m) geo.applyMatrix4(m);
    var p = geo.attributes.position, n = geo.attributes.normal, u = geo.attributes.uv, i;
    for (i = 0; i < p.count; i++) {
      c.pos.push(p.getX(i) - pv[0], p.getY(i) - pv[1], p.getZ(i) - pv[2]);
      c.nor.push(n.getX(i), n.getY(i), n.getZ(i));
      c.col.push(d[0] >> 16 & 255, d[0] >> 8 & 255, d[0] & 255);
      c.pro.push(Math.round(d[1] * 255), d[2] * 255, d[3], op.fuerza === undefined ? 100 : op.fuerza);
      if (op.uv || op.parche !== undefined) c.uv.push(u.getX(i), u.getY(i));
      if (op.parche !== undefined) c.parche.push(op.parche);
    }
    if (geo.index) for (i = 0; i < geo.index.count; i++) c.idx.push(base + geo.index.getX(i));
    else for (i = 0; i < p.count; i++) c.idx.push(base + i);
  }
  function pon(x, y, z, ry, rx, rz, s) {
    var m = new T.Matrix4(); s = s || 1;
    m.compose(new V3(x || 0, y || 0, z || 0), new T.Quaternion().setFromEuler(new T.Euler(rx || 0, ry || 0, rz || 0, 'YXZ')), new V3(s, s, s)); return m;
  }
  function por(a, b) { return new T.Matrix4().multiplyMatrices(a, b); }

  /* ---------- Formas ---------- */
  function geo(pos, nor, idx, uv) {
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    if (nor) g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
    if (uv) g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); if (!nor) g.computeVertexNormals(); return g;
  }
  /* Caja con cantos redondeados y malla regular (la luz se guarda por vértice). Base en y=0 */
  function caja(w, h, d, r, paso) {
    r = Math.min(r === undefined ? .008 : r, w / 2, h / 2, d / 2); paso = (paso || .11) * basto;
    var H = [w / 2, h / 2, d / 2], pos = [], nor = [], idx = [], tan = r > .02 && basto === 1 ? [1, .577, .268] : basto === 1 ? [1, .414] : [1];
    function eje(L) { var a = [], i, n = Math.max(1, Math.min(40, Math.ceil((L * 2 - 2 * r) / paso))); if (r > 0) tan.forEach(function (t) { a.push(-(L - r) - r * t); }); for (i = 0; i <= n; i++) a.push(-(L - r) + (2 * (L - r)) * i / n); if (r > 0) tan.slice().reverse().forEach(function (t) { a.push(L - r + r * t); }); return a; }
    [[0, 1, 2], [1, 2, 0], [2, 0, 1]].forEach(function (e) {
      [1, -1].forEach(function (s) {
        var A = eje(H[e[1]]), B = eje(H[e[2]]), b0 = pos.length / 3, i, j;
        for (i = 0; i < A.length; i++) for (j = 0; j < B.length; j++) {
          var p = [0, 0, 0]; p[e[0]] = s * H[e[0]]; p[e[1]] = A[i]; p[e[2]] = B[j];
          var q = p.map(function (v, k) { return Math.max(-(H[k] - r), Math.min(H[k] - r, v)); }), n = p.map(function (v, k) { return v - q[k]; }), l = Math.hypot(n[0], n[1], n[2]);
          if (l < 1e-9) { n = [0, 0, 0]; n[e[0]] = s; } else n = n.map(function (v) { return v / l; });
          pos.push(q[0] + n[0] * r, q[1] + n[1] * r + H[1], q[2] + n[2] * r); nor.push(n[0], n[1], n[2]);
        }
        for (i = 0; i < A.length - 1; i++) for (j = 0; j < B.length - 1; j++) {
          var a = b0 + i * B.length + j, c = a + B.length;
          if (s > 0) idx.push(a, c, c + 1, a, c + 1, a + 1); else idx.push(a, c + 1, c, a, a + 1, c + 1);
        }
      });
    });
    return geo(pos, nor, idx);
  }
  function torno(pts, seg) { seg = Math.round((seg || 28) / (basto > 1 ? 1.6 : 1)); return orienta(new T.LatheGeometry(pts.map(function (p) { return new V2(Math.max(p[0], .0001), p[1]); }), seg || 28)); }
  function cilindro(r, h, seg, b) { b = b === undefined ? .006 : b; if (r > .3) return torno([[0, 0], [r * .5, 0], [r - b, 0], [r, b], [r, h - b], [r - b, h], [r * .86, h], [r * .7, h], [r * .5, h], [r * .3, h], [r * .12, h], [0, h]], seg || 24); return torno([[0, 0], [r * .5, 0], [r - b, 0], [r, b], [r, h * .33], [r, h * .66], [r, h - b], [r - b, h], [r * .5, h], [0, h]], seg || 24); }
  function bola(r, seg) { return new T.SphereGeometry(r, seg || 20, Math.round((seg || 20) * .7)); }
  function volumen(g) { var p = g.attributes.position, x = g.index, v = 0, a = new V3(), b = new V3(), c = new V3(); for (var i = 0; i < x.count; i += 3) { a.fromBufferAttribute(p, x.getX(i)); b.fromBufferAttribute(p, x.getX(i + 1)); c.fromBufferAttribute(p, x.getX(i + 2)); v += a.dot(b.cross(c)); } return v; }
  function orienta(g) {
    if (volumen(g) < 0) { var x = g.index.array; for (var i = 0; i < x.length; i += 3) { var t = x[i]; x[i] = x[i + 2]; x[i + 2] = t; } }
    g.computeVertexNormals();
    if (g.type === 'LatheGeometry') { // cose la costura de la revolución
      var n = g.attributes.normal, k = g.parameters.points.length, s = g.parameters.segments;
      for (var j = 0; j < k; j++) { var a = j, b = s * k + j, v = new V3(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize(); n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z); }
    }
    return g;
  }
  /* Perfil rectangular redondeado: lista de [radio, altura] */
  function perfil(w, h, r, paso) {
    var o = [], i, c = [[w / 2 - r, r, -PI / 2], [w / 2 - r, h - r, 0], [-w / 2 + r, h - r, PI / 2], [-w / 2 + r, r, PI]], L = [h - 2 * r, w - 2 * r, h - 2 * r, w - 2 * r], D = [[0, 1], [-1, 0], [0, -1], [1, 0]];
    c.forEach(function (k, q) {
      for (i = 0; i <= 5; i++) { var a = k[2] + PI / 2 * i / 5; o.push([k[0] + Math.cos(a) * r, k[1] + Math.sin(a) * r]); }
      var n = Math.floor(L[q] / (paso || .12)), f = o[o.length - 1]; for (i = 1; i < n; i++) o.push([f[0] + D[q][0] * L[q] * i / n, f[1] + D[q][1] * L[q] * i / n]);
    });
    return o;
  }
  /* Barre un perfil por un arco. remate: extremos que se cierran en almohada */
  function barrido(pf, r, a0, a1, n, remate) {
    if (basto > 1) { n = Math.round(n / 1.7); pf = pf.filter(function (q, i) { return i % 2 === 0; }); }
    var pos = [], idx = [], k = pf.length, i, j, cx = 0, cy = 0, w; pf.forEach(function (p) { cx += p[0] / k; cy += p[1] / k; });
    for (i = 0; i <= n; i++) {
      var t = i / n, s = 1; if (remate) { t = .5 - .5 * Math.cos(PI * t); w = Math.min(t, 1 - t) / remate; if (w < 1) s = Math.sqrt(Math.max(.0004, 1 - (1 - w) * (1 - w))); }
      var a = a0 + (a1 - a0) * t;
      for (j = 0; j < k; j++) { var q = r + cx + (pf[j][0] - cx) * s; pos.push(Math.cos(a) * q, cy + (pf[j][1] - cy) * s, Math.sin(a) * q); }
    }
    for (i = 0; i < n; i++) for (j = 0; j < k; j++) { var A = i * k + j, B = i * k + (j + 1) % k, C = A + k, D = B + k; idx.push(A, C, D, A, D, B); }
    [0, n].forEach(function (e) { var b = pos.length / 3, o = e * k; for (j = 0; j < k; j++) pos.push(pos[(o + j) * 3], pos[(o + j) * 3 + 1], pos[(o + j) * 3 + 2]); var a = remate ? (e ? a1 : a0) : a0 + (a1 - a0) * e / n; pos.push(Math.cos(a) * (r + cx), cy, Math.sin(a) * (r + cx)); for (j = 0; j < k; j++) e ? idx.push(b + j, b + k, b + (j + 1) % k) : idx.push(b + (j + 1) % k, b + k, b + j); });
    return orienta(geo(pos, null, idx));
  }
  function tubo(pts, rad, n, m) {
    var c = new T.CatmullRomCurve3(pts.map(function (p) { return p.isVector3 ? p : new V3(p[0], p[1], p[2]); })); n = n || 14; m = m || 8;
    var g = new T.TubeGeometry(c, n, 1, m, false), p = g.attributes.position, q = g.attributes.normal;
    for (var i = 0; i < p.count; i++) { var u = Math.floor(i / (m + 1)) / n, r = typeof rad === 'function' ? rad(u) : rad; p.setXYZ(i, p.getX(i) - q.getX(i) * (1 - r), p.getY(i) - q.getY(i) * (1 - r), p.getZ(i) - q.getZ(i) * (1 - r)); }
    return g;
  }
  function lamina(forma, grueso, canto) { // forma plana con canto redondeado, de pie, mirando a +z
    return new T.ExtrudeGeometry(forma, { depth: grueso, bevelEnabled: canto > 0, bevelSize: canto || 0, bevelThickness: canto || 0, bevelSegments: 2, curveSegments: 24 });
  }

  /* ---------- Superficies planas con mapa de luz ---------- */
  function forma(w, h) { var s = new T.Shape(); s.moveTo(0, 0); s.lineTo(w, 0); s.lineTo(w, h); s.lineTo(0, h); s.lineTo(0, 0); return s; }
  function hueco(x, y, w, h) { var p = new T.Path(); p.moveTo(x, y); p.lineTo(x, y + h); p.lineTo(x + w, y + h); p.lineTo(x + w, y); p.lineTo(x, y); return p; }
  function arco(x, y, w, h, Clase) { var p = new (Clase || T.Path)(), r = w / 2; p.moveTo(x, y); p.lineTo(x, y + h - r); p.absarc(x + r, y + h - r, r, PI, 0, true); p.lineTo(x + w, y); p.lineTo(x, y); return p; }
  function cara(o, u, v, w, h, mat, dens, op) {
    op = op || {};
    var s = op.forma || forma(w, h); (op.huecos || []).forEach(function (q) { s.holes.push(q); });
    var g = new T.ShapeGeometry(s, 24), p = g.attributes.position, n = new V3().crossVectors(new V3().fromArray(u), new V3().fromArray(v)), i;
    for (i = 0; i < p.count; i++) { var a = p.getX(i), b = p.getY(i); g.attributes.uv.setXY(i, a, b); p.setXYZ(i, o[0] + u[0] * a + v[0] * b, o[1] + u[1] * a + v[1] * b, o[2] + u[2] * a + v[2] * b); g.attributes.normal.setXYZ(i, n.x, n.y, n.z); }
    parches.push({ o: o, u: u, v: v, n: [n.x, n.y, n.z], w: w, h: h, dens: dens, zona: modo.zona, ext: !!op.ext });
    mete(g, mat, null, { parche: parches.length - 1, capa: op.capa });
  }
  function piso(x0, x1, z0, z1, y, mat, d, op) { cara([x0, y, z1], [1, 0, 0], [0, 0, -1], x1 - x0, z1 - z0, mat, d, op); }
  function cielo(x0, x1, z0, z1, y, mat, d) { cara([x0, y, z0], [1, 0, 0], [0, 0, 1], x1 - x0, z1 - z0, mat, d); }
  function muro(lado, fijo, a, b, h, mat, d, op) { // lado: hacia dónde mira la pared. a < b
    if (lado === '+z') cara([a, 0, fijo], [1, 0, 0], [0, 1, 0], b - a, h, mat, d, op);
    if (lado === '-z') cara([b, 0, fijo], [-1, 0, 0], [0, 1, 0], b - a, h, mat, d, op);
    if (lado === '+x') cara([fijo, 0, b], [0, 0, -1], [0, 1, 0], b - a, h, mat, d, op);
    if (lado === '-x') cara([fijo, 0, a], [0, 0, 1], [0, 1, 0], b - a, h, mat, d, op);
  }
  /* Interior de un nicho en arco: canto y fondo */
  function nicho(M, x, y, w, h, prof, mat, dens) {
    var pts = arco(x, y, w, h).getPoints(20), pos = [], nor = [], idx = [], i, j, m = 3, c = new V2(x + w / 2, y + h - w / 2);
    for (i = 0; i < pts.length; i++) for (j = 0; j <= m; j++) { var q = pts[i], n = q.y > c.y + .001 ? new V2(c.x - q.x, c.y - q.y).normalize() : new V2(q.x < c.x ? 1 : -1, 0); pos.push(q.x, q.y, -prof * j / m); nor.push(n.x, n.y, 0); }
    for (i = 0; i < pts.length - 2; i++) for (j = 0; j < m; j++) { var a = i * (m + 1) + j, b = a + m + 1; idx.push(a, b + 1, b, a, a + 1, b + 1); }
    var k = pos.length / 3; pos.push(x, y, 0, x + w, y, 0, x + w, y, -prof, x, y, -prof); for (i = 0; i < 4; i++) nor.push(0, 1, 0); idx.push(k, k + 1, k + 2, k, k + 2, k + 3);
    mete(geo(pos, nor, idx), mat, M);
    var o = new V3(x, y, -prof).applyMatrix4(M), u = new V3(1, 0, 0).transformDirection(M);
    cara(o.toArray(), u.toArray(), [0, 1, 0], w, h, mat, dens, { forma: arco(0, 0, w, h, T.Shape) });
  }

  function luz(o) { luces.push(Object.assign({ zona: modo.zona, conf: modo.conf, foco: 1 }, o)); }
  function ojo(x, y, z, fuerza) { // foco empotrado
    mete(new T.CircleGeometry(.06, 20), 'blanca', pon(x, y - .006, z, 0, PI / 2), { fuerza: 220 }); // solo se ven desde abajo
    mete(new T.RingGeometry(.06, .08, 20), 'blanco', pon(x, y - .005, z, 0, PI / 2));
    luz({ tipo: 'rect', c: [x, y - .012, z], u: [.055, 0, 0], v: [0, 0, .055], n: [0, -1, 0], l: [fuerza, fuerza * .955, fuerza * .905], foco: 2.6 });
  }
  function hojas(pos, nor, idx, mat) { mete(geo(pos, nor, idx), mat, null, { capa: 'hojas' }); }
  function hoja(B, p, d, largo, ancho, n) { // rombo de cuatro puntos
    var l = new V3().crossVectors(d, n); if (l.lengthSq() < 1e-6) l.set(1, 0, 0); l.normalize().multiplyScalar(ancho / 2);
    var m = p.clone().addScaledVector(d, largo * .45), f = p.clone().addScaledVector(d, largo), k = B.pos.length / 3;
    [p, m.clone().add(l), m.clone().sub(l), f].forEach(function (q) { B.pos.push(q.x, q.y, q.z); B.nor.push(n.x, n.y, n.z); }); B.idx.push(k, k + 1, k + 3, k, k + 3, k + 2);
  }
  function lote() { return { pos: [], nor: [], idx: [] }; }

  /* ================== OBRA ==================
     Distribución deducida del vídeo de Doral: puerta a la izquierda, pasillo al fondo, pared con el nombre,
     arco del café y banco en la pared derecha. Medidas y suites sin confirmar. */
  var L = MEDIDAS.lobby, C = MEDIDAS.pasillo, S = MEDIDAS.suite, HM = 2.87, A = .92, X0 = -5.2, X1 = 5.2, PX = -.9;
  var CUARTOS = [
    { n: '112', lado: -1, z0: -3.6, z1: -.12, puerta: -1.3 }, { n: '114', lado: -1, z0: S.z0, z1: S.z1, puerta: -4.8 }, { n: '116', lado: -1, z0: -10.3, z1: -6.84, puerta: -7.8 },
    { n: '111', lado: 1, z0: -3.9, z1: -.85, puerta: -2.0 }, { n: '113', lado: 1, z0: -6.95, z1: -4.02, puerta: -5.1 }, { n: '115', lado: 1, z0: -10.3, z1: -7.07, puerta: -8.1 }
  ];
  var PW = 1.05, PH = 2.3, FR = { x0: X0, x1: -2.42, z0: 0, z1: L.z1, puerta: 2.1 }; // FR: suite de la fachada
  var CAFE = { x: 3.22, w: 1.86, h: 2.72 };

  piso(-15, 15, -20, 16, -.06, 'terreno', 9, { ext: true, capa: 'terreno' });

  function intrados(M, x, y, w, h, prof, mat) { // canto interior de un arco de paso
    var pts = arco(x, y, w, h).getPoints(20), pos = [], nor = [], idx = [], i, j, m = 2, c = new V2(x + w / 2, y + h - w / 2);
    for (i = 0; i < pts.length; i++) for (j = 0; j <= m; j++) { var q = pts[i], n = q.y > c.y + .001 ? new V2(c.x - q.x, c.y - q.y).normalize() : new V2(q.x < c.x ? 1 : -1, 0); pos.push(q.x, q.y, -prof * j / m); nor.push(n.x, n.y, 0); }
    for (i = 0; i < pts.length - 2; i++) for (j = 0; j < m; j++) { var a = i * (m + 1) + j, b = a + m + 1; idx.push(a, b + 1, b, a, a + 1, b + 1); }
    mete(geo(pos, nor, idx), mat, M);
  }
  /* Bloque de planta alargada con extremos redondos (mostrador) */
  function pildora(w, d, h, paso) {
    var r = d / 2, l = w / 2 - r, B = [], i, j, k, n = Math.max(2, Math.round(2 * l / paso)), pos = [], nor = [], idx = [], m = Math.max(1, Math.round(h / paso));
    for (i = 0; i < n; i++) B.push([-l + 2 * l * i / n, r, 0, 1, -l + 2 * l * i / n]);
    for (i = 0; i < 18; i++) { var a = PI / 2 - PI * i / 18; B.push([l + Math.cos(a) * r, Math.sin(a) * r, Math.cos(a), Math.sin(a), l]); }
    for (i = 0; i < n; i++) B.push([l - 2 * l * i / n, -r, 0, -1, l - 2 * l * i / n]);
    for (i = 0; i < 18; i++) { a = -PI / 2 - PI * i / 18; B.push([-l + Math.cos(a) * r, Math.sin(a) * r, Math.cos(a), Math.sin(a), -l]); }
    k = B.length;
    for (j = 0; j <= m; j++) B.forEach(function (q) { pos.push(q[0], h * j / m, q[1]); nor.push(q[2], 0, q[3]); });
    for (j = 0; j < m; j++) for (i = 0; i < k; i++) { a = j * k + i; var b = j * k + (i + 1) % k; idx.push(a, b, b + k, a, b + k, a + k); }
    var o = pos.length / 3, R = [1, .97, .6, .25, 0];
    R.forEach(function (f) { B.forEach(function (q) { pos.push(q[4] + (q[0] - q[4]) * f, h, q[1] * f); nor.push(0, 1, 0); }); });
    for (j = 0; j < R.length - 1; j++) for (i = 0; i < k; i++) { a = o + j * k + i; b = o + j * k + (i + 1) % k; idx.push(a, b, b + k, a, b + k, a + k); }
    var g = geo(pos, nor, idx); if (volumen(g) < 0) { var x = g.index.array; for (i = 0; i < x.length; i += 3) { var t = x[i]; x[i] = x[i + 2]; x[i + 2] = t; } } return g;
  }
  function vaso(M, r, h, mat, tipo) { var p = { ancho: [[0, 0], [.5, 0], [.62, .04], [.94, .34], [1, .56], [.86, .8], [.5, .92], [.46, 1], [.4, 1], [.36, .9], [0, .85]], alto: [[0, 0], [.52, 0], [.58, .03], [.82, .4], [1, .72], [.92, .84], [.66, .9], [.72, 1], [.62, 1], [.56, .9], [0, .86]], botella: [[0, 0], [.7, 0], [.86, .05], [1, .3], [.9, .54], [.42, .68], [.32, .84], [.42, 1], [.32, 1], [.24, .86], [0, .8]] }[tipo || 'ancho']; mete(torno(p.map(function (q) { return [q[0] * r, q[1] * h]; }), 30), mat, M); }
  function mata(x, y, z, r, h, n) { // hierba en maceta
    var B = lote(), D = lote(), i; for (i = 0; i < n; i++) { var a = azar() * 2 * PI, q = Math.sqrt(azar()) * r * .7, inc = entre(.15, .75), d = new V3(Math.cos(a) * inc, 1, Math.sin(a) * inc).normalize(); hoja(i % 3 ? B : D, new V3(x + Math.cos(a) * q, y, z + Math.sin(a) * q), d, h * entre(.6, 1.1), r * .16, new V3(Math.cos(a), .6, Math.sin(a)).normalize()); }
    hojas(B.pos, B.nor, B.idx, 'hoja'); hojas(D.pos, D.nor, D.idx, 'hoja2');
  }
  function ramo(x, y, z, h, n) { // ramas sueltas de olivo en un jarrón
    var B = lote(), D = lote(), i, j; for (i = 0; i < n; i++) { var a = i * 2.3 + .5, c = Math.cos(a), s = Math.sin(a), cv = new T.CatmullRomCurve3([new V3(x, y, z), new V3(x + c * h * .12, y + h * .4, z + s * h * .08), new V3(x + c * h * .38, y + h * .78, z + s * h * .18), new V3(x + c * h * .62, y + h * entre(.85, 1.05), z + s * h * .22)]); mete(tubo(cv.getPoints(6), .0035, 8, 4), 'corteza'); for (j = 0; j < 46; j++) { var t = .25 + .75 * azar(), p = cv.getPoint(t), d = cv.getTangent(t), o = new V3(entre(-1, 1), entre(-.4, 1), entre(-1, 1)).normalize(); hoja(j % 3 ? B : D, p, d.multiplyScalar(.7).add(o).normalize(), h * entre(.1, .15), h * .032, new V3(o.x, .8, o.z).normalize()); } }
    hojas(B.pos, B.nor, B.idx, 'hoja'); hojas(D.pos, D.nor, D.idx, 'hoja2');
  }

  /* ---------- Entrada ---------- */
  piso(L.x0, L.x1, L.z0, L.z1 + .1, 0, 'suelo', 40); cielo(L.x0, L.x1, L.z0, L.z1, L.h, 'techo', 20);
  muro('+z', 0, L.x0, L.x1, L.h, 'estuco', 46, { huecos: [arco(CAFE.x - L.x0, 0, CAFE.w, CAFE.h), hueco(C.x0 - L.x0, 0, C.x1 - C.x0, C.h)] });
  muro('+x', L.x0, L.z0, L.z1, L.h, 'estuco', 34, { huecos: [hueco(L.z1 - FR.puerta - PW / 2, 0, PW, PH)] });
  muro('-x', L.x1, L.z0, L.z1, L.h, 'estuco', 36);

  (function () { // fachada negra de cristal
    var z = L.z1 + .1, xs = [X0 - .1, -3.85, -2.36, PX - 1.03, PX + 1.03, 1.4, 2.7, 4.0, X1 + .1], i;
    xs.forEach(function (x) { mete(caja(.06, L.h, .12, .005, .5), 'negro', pon(x, 0, z)); });
    for (i = 0; i < xs.length - 1; i++) {
      var w = xs[i + 1] - xs[i], cx = (xs[i] + xs[i + 1]) / 2, p = i === 3;
      if (!p) mete(caja(w, .07, .1, .005, .5), 'negro', pon(cx, 0, z)); mete(caja(w, .07, .1, .005, .5), 'negro', pon(cx, 2.35, z)); mete(caja(w, .1, .1, .005, .5), 'negro', pon(cx, L.h - .1, z));
      mete(new T.PlaneGeometry(w, p ? L.h - 2.35 : L.h), 'blanco', pon(cx, p ? 2.35 + (L.h - 2.35) / 2 : L.h / 2, z), { capa: 'vidrio', uv: true, fuerza: 0 });
    }
    [[PX - 1, 1], [PX + 1, -1]].forEach(function (d, k) {
      var g = 'hojaPuerta' + k, W = .99; pivotes[g] = [d[0], 0, z];
      con({ g: g }, function () {
        var x = d[0], s = d[1];
        [.05, W - .05].forEach(function (q) { mete(caja(.1, 2.33, .05, .005, .5), 'negro', pon(x + s * q, .01, z)); });
        [[.01, .16], [2.22, .11]].forEach(function (y) { mete(caja(W, y[1], .05, .005, .5), 'negro', pon(x + s * W / 2, y[0], z)); });
        mete(new T.PlaneGeometry(W, 2.3), 'blanco', pon(x + s * W / 2, 1.16, z), { capa: 'vidrio', uv: true, fuerza: 0 });
        mete(tubo([[x + s * .1, 1.02, z - .06], [x + s * (W - .1), 1.02, z - .06]], .018, 2, 8), 'aluminio');
      });
    });
    luz({ tipo: 'rect', c: [1.45, 1.75, L.z1 - .02], u: [3.6, 0, 0], v: [0, 1.6, 0], n: [0, 0, -1], l: [1.75, 1.78, 1.83], foco: 1 });
    luz({ tipo: 'rect', c: [-3.8, 1.75, L.z1 - .02], u: [1.3, 0, 0], v: [0, 1.6, 0], n: [0, 0, -1], l: [2.3, 2.34, 2.4], foco: 1 });
    mete(new T.PlaneGeometry(.62, .31), 'blanco', pon(PX, 2.87, z + .07), { capa: 'rotulo:local', uv: true });
    /* porche: techo negro y muro blanco al final */
    cara([X0 - .2, 3.3, z + .08], [1, 0, 0], [0, 0, 1], X1 - X0 + .4, 2.6, 'negro', 5, { ext: true });
    cara([X1 + .12, 0, z + .08], [0, 0, 1], [0, 1, 0], 2.6, 3.3, 'fachada', 8, { ext: true });
  })();
  con({ g: 'cortina' }, function () { // visillo del techo al suelo
    pivotes.cortina = [0, 0, 0];
    var x0 = .34, x1 = 5.12, z = L.z1 - .2, n = 330, m = 6, pos = [], idx = [], i, j, H = L.h - .03;
    for (i = 0; i <= n; i++) for (j = 0; j <= m; j++) { var t = i / n, y = H * j / m, f = t * 46 * 2 * PI, k = 1 + .35 * Math.sin(t * 31) * (1 - j / m); pos.push(x0 + (x1 - x0) * t + Math.sin(f * 2) * .008, .015 + y, z + Math.sin(f) * .042 * k); }
    for (i = 0; i < n; i++) for (j = 0; j < m; j++) { var a = i * (m + 1) + j, b = a + m + 1; idx.push(a, b + 1, b, a, a + 1, b + 1); }
    mete(geo(pos, null, idx), 'cortina', null, { capa: 'tela' }); mete(caja(x1 - x0 + .05, .025, .05, .004, .5), 'blanco', pon((x0 + x1) / 2, L.h - .025, z));
  });
  mete(new T.PlaneGeometry(1.75, 1.05), 'negro', pon(PX, .012, 5.05, 0, -PI / 2), { capa: 'rotulo:felpudo', uv: true });
  mete(torno([[0, 0], [.17, 0], [.2, .03], [.23, .4], [.235, .46], [.215, .46], [.2, .42], [0, .41]], 34), 'blanco', pon(.62, 0, 5.42)); mata(.62, .4, 5.42, .22, .46, 260);

  [[-1.6, 1.2], [.2, 1.3], [1.9, .75], [3.0, .9], [4.15, .75], [-1.5, 3.6], [.4, 3.7], [2.3, 3.6], [4.0, 3.2], [-1.4, 5.3], [1.2, 5.2], [3.2, 5.1], [4.4, 1.9], [4.4, 4.4]].forEach(function (p) { ojo(p[0], L.h, p[1], 84); });

  /* Mostrador de extremos redondos */
  (function () {
    var x = 1.92, z = 2.2; mete(pildora(1.9, .66, 1.0, .1), 'mostrador', pon(x, 0, z)); mete(pildora(1.96, .72, .045, .1), 'cuarzo', pon(x, 1.0, z));
    mete(caja(.36, .012, .25, .004), 'negro', pon(x + .3, 1.045, z - .02)); mete(caja(.36, .235, .01, .004), 'negro', pon(x + .3, 1.055, z + .11, 0, .25));
    vaso(pon(x - .62, 1.045, z + .02), .075, .17, 'cuarzo'); mata(x - .62, 1.2, z + .02, .06, .16, 60);
  })();
  mete(new T.PlaneGeometry(2.0, .46, 10, 2), 'estuco', pon((C.x1 + CAFE.x) / 2, 1.93, .006), { capa: 'rotulo:marca', uv: true });

  /* Rincón del café, dentro del arco */
  (function () {
    var cx = CAFE.x + CAFE.w / 2, M = pon(cx, 0, -.6), W = CAFE.w - .012, i, en = function (x, y, z, ry) { return por(M, pon(x, y, z, ry)); };
    nicho(pon(0, 0, 0), CAFE.x, 0, CAFE.w, CAFE.h, .6, 'estuco', 46);
    mete(caja(W, .79, .52, .003), 'greige', en(0, .1, .27)); mete(caja(W, .1, .46, .003), 'negro', en(0, 0, .24));
    for (i = 0; i < 5; i++) mete(caja(W / 5 - .006, .785, .02, .003, .13), 'greige', en(-W / 2 + W / 5 * (i + .5), .1, .54));
    mete(caja(W, .035, .57, .004), 'cuarzo', en(0, .89, .285)); mete(caja(W, .45, .012, .002, .09), 'acanalado', en(0, .925, .008));
    [1.375, 1.77].forEach(function (y) { mete(caja(W, .045, .27, .004, .09), 'greige', en(0, y, .137)); });
    mete(caja(W - .1, .012, .018, .002, .3), 'calida', en(0, 1.362, .05), { fuerza: 120 }); luz({ tipo: 'rect', c: [cx, 1.355, -.545], u: [W / 2 - .06, 0, 0], v: [0, 0, .012], n: [0, -1, 0], l: [44, 38, 29] });
    luz({ tipo: 'rect', c: [cx, 1.83, -.44], u: [W / 2 - .12, 0, 0], v: [0, 0, .02], n: [0, 1, 0], l: [7, 6.2, 5] });
    mete(caja(.2, .31, .33, .012), 'oscuro', en(-.5, .925, .25)); mete(caja(.13, .05, .1, .008), 'negro', en(-.5, 1.06, .43)); mete(caja(.16, .02, .13, .004), 'negro', en(-.5, .925, .46));
    [0, 1, 2, 3].forEach(function (k) { mete(cilindro(.036, .09, 16), 'blanco', en(-.26 + (k % 2) * .08, .925 + (k > 1 ? .09 : 0), .2)); }); mete(caja(.24, .035, .17, .006), 'blanco', en(-.2, .925, .38));
    mete(tubo([[.42, .92, .1], [.42, 1.16, .1], [.42, 1.25, .13], [.42, 1.26, .2], [.42, 1.2, .25]], .012, 16, 8), 'laton', M); mete(caja(.36, .01, .3, .004), 'aluminio', en(.42, .921, .33)); mete(tubo([[.42, 1.0, .1], [.48, 1.03, .13]], .007, 2, 6), 'laton', M);
    mete(cilindro(.035, .13, 16), 'blanco', en(.68, .925, .14));
    [[-.62, .24, 0], [-.6, .22, .034]].forEach(function (b, k) { mete(caja(b[1], .032, .16, .003), k ? 'blanco' : 'negro', en(b[0], 1.42 + b[2], .14, .05 * k)); });
    [[-.24, .14], [-.16, .1], [-.2, .07]].forEach(function (c, k) { mete(cilindro(.03, c[1], 16), 'vela', en(c[0], 1.42, .11 + k * .035)); }); vaso(en(.14, 1.42, .14), .085, .2, 'oscuro'); mete(caja(.2, .03, .15, .003), 'libro', en(.46, 1.42, .14)); mete(caja(.18, .028, .14, .003), 'libro2', en(.46, 1.451, .14, .12)); vaso(en(.74, 1.42, .14), .05, .1, 'greige');
    vaso(en(-.62, 1.815, .14), .08, .23, 'oscuro', 'botella'); ramo(cx - .62, 2.03, -.46, .42, 4); mete(caja(.24, .03, .16, .003), 'blanco', en(-.2, 1.815, .14)); mete(caja(.22, .028, .15, .003), 'libro', en(-.2, 1.846, .14, -.08));
    vaso(en(.2, 1.815, .13), .045, .14, 'blanco', 'botella'); vaso(en(.32, 1.815, .15), .04, .19, 'blanco', 'botella'); vaso(en(.58, 1.815, .13), .065, .2, 'blanco', 'alto');
  })();

  /* Sala: banco colgado con tres hornacinas */
  (function () {
    var zc = 2.72, W = 4.3, M = pon(L.x1, 0, zc, -PI / 2), P0 = .27, PWd = 3.4, y0 = 1.2, PHt = 1.92, en = function (x, y, z, ry, rx) { return por(M, pon(x, y, z, ry, rx)); }, i;
    mete(caja(W + .1, 2.0, .03, .004), 'panel', en(0, 1.16, .017)); mete(caja(W, .27, .035, .003, .09), 'acanalado', en(0, .93, .02));
    /* cajón de microcemento con los arcos */
    var N = [-1.03, 0, 1.03], nw = .72, nh = 1.45, ny = 1.36;
    cara([L.x1 - P0, y0, zc - PWd / 2], [0, 0, 1], [0, 1, 0], PWd, PHt, 'cemento', 52, { huecos: N.map(function (x) { return arco(x - nw / 2 + PWd / 2, ny - y0, nw, nh); }) });
    N.forEach(function (x) { nicho(en(0, 0, P0), x - nw / 2, ny, nw, nh, P0 - .035, 'cemento', 52); });
    [-1, 1].forEach(function (s) { mete(caja(.012, PHt, P0 - .002, .002, .09), 'cemento', en(s * (PWd / 2 - .0055), y0, P0 / 2)); }); mete(caja(PWd, .012, P0 - .002, .002, .09), 'cemento', en(0, y0 + PHt - .012, P0 / 2)); mete(caja(PWd, .012, P0 - .002, .002, .09), 'cemento', en(0, y0, P0 / 2));
    vaso(en(-1.03, ny, .15), .075, .3, 'blanco', 'botella'); vaso(en(0, ny, .15), .085, .25, 'pardo', 'botella'); vaso(en(1.03, ny, .15), .085, .3, 'oscuro', 'alto');
    /* banco: zócalo metido con luz debajo, asiento y respaldo colgado de correas */
    mete(caja(W - .16, .21, .3, .004), 'greige', en(0, 0, .16)); mete(caja(W, .2, .52, .006), 'greige', en(0, .2, .27)); mete(caja(W, .125, .57, .035, .09), 'cojin', en(0, .4, .285)); mete(caja(W - .16, .33, .17, .06, .09), 'cojin', en(0, .555, .12));
    mete(caja(W - .1, .012, .02, .002, .3), 'calida', en(0, .187, .47), { fuerza: 120 }); luz({ tipo: 'rect', c: [L.x1 - .47, .183, zc], u: [0, 0, W / 2 - .06], v: [.014, 0, 0], n: [0, -1, 0], l: [58, 49, 37] });
    [-1.92, -1.02, -.86, .1, .26, 1.18, 1.92].forEach(function (x) { mete(caja(.022, .355, .19, .007, .1), 'blanco', en(x, .55, .118)); mete(tubo([[x, .9, .12], [x, .96, .045]], .006, 2, 6), 'blanco', M); });
  })();
  [[3.75, 1.95], [3.75, 3.35]].forEach(function (p, i) {
    mete(caja(.5, .3, .5, .006), 'pata', pon(p[0], 0, p[1])); mete(caja(.86, .1, .86, .008, .09), 'blanco', pon(p[0], .3, p[1]));
    if (i) { mete(torno([[0, 0], [.06, 0], [.12, .06], [.13, .12], [.1, .19], [.085, .19], [.08, .17], [0, .165]], 30), 'cuarzo', pon(p[0] + .12, .4, p[1] - .1)); mata(p[0] + .12, .56, p[1] - .1, .085, .2, 110); }
    else { [0, 1].forEach(function (b) { mete(caja(.26 - b * .03, .028, .19, .003), b ? 'libro' : 'blanco', pon(p[0] - .12, .4 + b * .029, p[1] + .1, .2 + b * .15)); }); vaso(pon(p[0] + .2, .4, p[1] - .16), .06, .1, 'cuarzo'); }
  });

  /* Olivo en maceta, junto al visillo */
  var OX = 4.35, OZ = 5.3; pivotes.olivo = [OX, 0, OZ];
  mete(torno([[0, 0], [.2, 0], [.225, .03], [.27, .42], [.275, .5], [.25, .5], [.235, .45], [0, .44]], 38), 'cuarzo', pon(OX, 0, OZ));
    con({ g: 'olivo' }, function () {
      var B = lote(), D = lote(), cen = new V3(OX, 2.15, OZ);
      mete(tubo([[OX, .3, OZ], [OX + .015, .8, OZ - .01], [OX - .02, 1.15, OZ + .015], [OX + .01, 1.55, OZ], [OX, 2.1, OZ - .02]], function (u) { return .043 * (1 - u * .62); }, 18, 9), 'corteza');
      function rama(p, d, l, r, n) {
        var k = new V3(entre(-.18, .18), entre(.02, .2), entre(-.18, .18)), f = p.clone().addScaledVector(d, l).addScaledVector(k, l * .7), m = p.clone().addScaledVector(d, l * .5);
        mete(tubo([p, m, f], function (u) { return r * (1 - u * .45); }, 4, 5), 'corteza');
        var d2 = f.clone().sub(m).normalize(), i;
        if (n <= 1) for (i = 0; i < (n ? 9 : 17); i++) {
          var t = azar(), q = p.clone().lerp(f, .12 + t * .95), o = new V3(entre(-1, 1), entre(-.6, .9), entre(-1, 1)).normalize(), dir = d2.clone().multiplyScalar(.8).add(o).normalize();
          var nn = q.clone().sub(cen).multiply(new V3(1, .5, 1)).normalize().add(new V3(entre(-.35, .35), .55 + entre(-.2, .3), entre(-.35, .35))).normalize();
          hoja(azar() < .62 ? B : D, q, dir, entre(.055, .085), entre(.014, .02), nn);
        }
        if (n > 0) for (i = 0; i < 3; i++) { var g = azar() * 2 * PI, w = entre(.45, .85), e1 = new V3().crossVectors(d2, new V3(.3, 1, .2)).normalize(), e2 = new V3().crossVectors(d2, e1); rama(p.clone().lerp(f, i === 0 ? 1 : entre(.5, .95)), d2.clone().addScaledVector(e1, Math.cos(g) * w).addScaledVector(e2, Math.sin(g) * w).add(new V3(0, .16, 0)).normalize(), l * entre(.62, .78), r * .62, n - 1); }
      }
      for (var i = 0; i < 11; i++) { var y = 1.32 + i * .075, a = i * 2.4 + .4, inc = .35 + i * .085; rama(new V3(OX, y, OZ), new V3(Math.cos(a), inc, Math.sin(a)).normalize(), .4 - i * .012, .015, 3); }
      hojas(B.pos, B.nor, B.idx, 'hoja'); hojas(D.pos, D.nor, D.idx, 'hoja2');
    });

  function butaca(x, z, ry) { // tres apoyos gruesos y respaldo en herradura
    var M = pon(x, 0, z, ry), k = PI / 180;
    mete(barrido(perfil(.13, .25, .055, .07), .33, -215 * k, 35 * k, 40, .05), 'rizo', por(M, pon(0, .47, 0)));
    [[-160, .13], [-20, .13], [-90, .15]].forEach(function (a) { var c = a[0] * k; mete(caja(.13, .56, a[1] + .05, .045, .08), 'rizo', por(M, pon(Math.cos(c) * .33, 0, Math.sin(c) * .33, -c + (a[0] === -90 ? 0 : 0)))); });
    mete(torno([[0, 0], [.18, 0], [.245, .012], [.275, .05], [.275, .1], [.25, .145], [.18, .16], [.09, .165], [0, .165]], 36), 'rizo', por(M, pon(0, .29, .0)));
  }

  /* ---------- Pasillo ---------- */
  var ZA = -9.1; // arco del fondo
  con({ zona: 'pasillo' }, function () { piso(C.x0, C.x1, C.z0, C.z1, 0, 'suelo', 36); }); cielo(C.x0, C.x1, C.z0, C.z1, C.h, 'techo', 20);
  function puertas(lado) { return CUARTOS.filter(function (c) { return c.lado === lado; }); }
  muro('+x', C.x0, C.z0, C.z1, C.h, 'liso', 32, { huecos: puertas(-1).map(function (c) { return hueco(C.z1 - c.puerta - PW / 2, 0, PW, PH); }) });
  muro('-x', C.x1, C.z0, C.z1, C.h, 'liso', 32, { huecos: puertas(1).map(function (c) { return hueco(c.puerta - PW / 2 - C.z0, 0, PW, PH); }) });
  muro('+z', C.z0, C.x0, C.x1, C.h, 'liso', 30);
  muro('+z', ZA, C.x0, C.x1, C.h, 'liso', 40, { huecos: [arco(.11, 0, C.x1 - C.x0 - .22, 2.5)] }); muro('-z', ZA - .16, C.x0, C.x1, C.h, 'liso', 20, { huecos: [arco(.11, 0, C.x1 - C.x0 - .22, 2.5)] });
  intrados(pon(0, 0, ZA), C.x0 + .11, 0, C.x1 - C.x0 - .22, 2.5, .16, 'liso');
  [-.45, -2.2, -3.95, -5.7, -7.45, -8.7].forEach(function (z) { ojo(0, C.h, z, 170); });
  (function () { // puerta de cristal del fondo, a contraluz
    var z = C.z0 + .03; [-.7, 0, .7].forEach(function (x) { mete(caja(.055, 2.4, .06, .004, .4), 'negro', pon(x, 0, z)); }); [[0, .07], [2.34, .07]].forEach(function (y) { mete(caja(1.45, y[1], .06, .004, .4), 'negro', pon(0, y[0], z)); });
    mete(new T.PlaneGeometry(1.36, 2.3), 'dia', pon(0, 1.2, z - .02), { fuerza: 62 }); luz({ tipo: 'rect', c: [0, 1.2, z + .04], u: [.66, 0, 0], v: [0, 1.1, 0], n: [0, 0, 1], l: [3.4, 3.45, 3.5] });
    mete(new T.PlaneGeometry(.3, .15), 'negro', pon(.35, 2.12, z + .035), { capa: 'rotulo:numero', uv: true }); mete(tubo([[.08, .95, z + .06], [.08, 1.3, z + .06]], .012, 2, 8), 'negro');
    mete(torno([[0, 0], [.12, 0], [.15, .04], [.17, .3], [.15, .3], [0, .27]], 26), 'oscuro', pon(-.47, 0, z + .32)); ramo(-.47, .27, z + .32, 1.25, 5);
    mete(caja(.34, .19, .03, .005), 'blanco', pon(0, 2.53, ZA + .02)); mete(new T.PlaneGeometry(.31, .16), 'negro', pon(0, 2.625, ZA + .04), { capa: 'rotulo:salida', uv: true });
  })();

  function puertaCristal(s, X, z, i, g) { // marco negro y hoja corredera; s: lado hacia el que queda el cuarto
    var xi = X - s * .05;
    [[z - PW / 2 + .015], [z + PW / 2 - .015]].forEach(function (q) { mete(caja(.15, PH, .035, .003, .4), 'negro', pon(X + s * .06, 0, q[0])); }); mete(caja(.15, .035, PW, .003, .4), 'negro', pon(X + s * .06, PH - .035, z)); mete(caja(.06, .07, 2.3, .004, .4), 'negro', pon(xi, PH + .04, z - .58));
    if (g === 'puerta') pivotes.puerta = [xi, 0, z];
    con({ g: g }, function () {
      var W = 1.13, H = 2.32;
      [-1, 1].forEach(function (q) { mete(caja(.035, H, .07, .004, .4), 'negro', pon(xi, .015, z + q * (W / 2 - .035))); }); [.015, H - .075].forEach(function (y) { mete(caja(.035, .09, W - .12, .004, .4), 'negro', pon(xi, y, z)); });
      mete(new T.PlaneGeometry(W - .12, H - .1, 2, 5), 'blanco', pon(xi, H / 2, z, -s * PI / 2), { capa: 'rotulo:puerta' + i, uv: true }); mete(tubo([[xi - s * .05, .85, z + .44], [xi - s * .05, 1.25, z + .44]], .012, 2, 8), 'negro');
    });
  }
  CUARTOS.forEach(function (c, i) { puertaCristal(c.lado, c.lado * C.x1, c.puerta, i, c.n === '114' ? 'puerta' : 'fijo'); });
  puertaCristal(-1, L.x0, FR.puerta, 6, 'fijo');

  /* ---------- Suites ---------- */
  function bajo(M, w, op) { // mueble bajo; la espalda en z=0 y mira a +z
    op = op || {}; var n = Math.max(2, Math.round(w / .55)), i, f = (w - .02) / n;
    mete(caja(w, .76, .5, .004), 'mate', por(M, pon(0, .1, .26))); mete(caja(w - .04, .1, .43, .003), 'oscuro', por(M, pon(0, 0, .23)));
    for (i = 0; i < n; i++) { var x = -w / 2 + .01 + f * (i + .5); if (i % 2) [0, 1, 2].forEach(function (k) { mete(caja(f - .006, .245, .018, .003, .15), 'mate', por(M, pon(x, .105 + k * .25, .518))); }); else mete(caja(f - .006, .745, .018, .003, .15), 'mate', por(M, pon(x, .105, .518))); }
    mete(caja(w + .01, .035, .54, .004), 'cuarzo', por(M, pon(0, .86, .27)));
    if (op.lavabo !== undefined) { mete(caja(.42, .012, .32, .02), 'aluminio', por(M, pon(op.lavabo, .888, .28))); mete(tubo([[op.lavabo, .89, .08], [op.lavabo, 1.12, .08], [op.lavabo, 1.19, .12], [op.lavabo, 1.18, .19], [op.lavabo, 1.13, .21]], .011, 14, 8), 'negro', M); }
  }
  function alto(M, w, y, h, d, mats) { mete(caja(w, h, d, .004), 'mate', por(M, pon(0, y, d / 2 + .005))); var n = Math.max(1, Math.round(w / .55)), i, f = w / n; for (i = 0; i < n; i++) mete(caja(f - .006, h - .006, .018, .003, .15), mats[i % mats.length], por(M, pon(-w / 2 + f * (i + .5), y + .003, d + .012))); }
  function marcoEspejo(M, s) {
    mete(lamina(s, .012, 0), 'espejo', por(M, pon(0, 0, .006))); var q = s.getSpacedPoints(110).map(function (p) { return new V3(p.x, p.y, .016); }); q.pop();
    var c = new T.CatmullRomCurve3(q, true, 'catmullrom', .5), g = new T.TubeGeometry(c, 110, .012, 7, true); mete(g, 'laton', M);
  }
  function espejoNegro(M, w, h) { mete(caja(w, h, .03, .004, .3), 'negro', por(M, pon(0, 0, .016))); mete(new T.PlaneGeometry(w - .07, h - .07), 'espejo', por(M, pon(0, h / 2, .033))); }
  function camilla(M) { // cabecera hacia -z, pies hacia +z
    mete(caja(.5, .5, 1.1, .02), 'mate', M); mete(caja(.68, .08, 1.82, .02), 'mate', por(M, pon(0, .5, 0))); mete(caja(.72, .12, 1.86, .045, .08), 'sabana', por(M, pon(0, .57, 0)));
    mete(caja(.8, .36, 1.2, .045, .06), 'manta', por(M, pon(0, .37, .36))); mete(caja(.76, .09, .22, .04, .06), 'sabana', por(M, pon(0, .675, -.2))); mete(caja(.46, .1, .3, .045, .05), 'sabana', por(M, pon(0, .69, -.7)));
  }
  function taburete(x, z) { mete(cilindro(.2, .02, 30), 'aluminio', pon(x, 0, z)); mete(cilindro(.025, .42, 12), 'aluminio', pon(x, .02, z)); mete(torno([[0, 0], [.15, 0], [.18, .03], [.18, .06], [.15, .09], [0, .095]], 30), 'mate', pon(x, .43, z)); }
  function placa(x, z, y, w, l) { mete(new T.PlaneGeometry(w, w), 'blanca', pon(x, y - .008, z, 0, PI / 2), { fuerza: 150 }); luz({ tipo: 'rect', c: [x, y - .02, z], u: [w / 2 - .01, 0, 0], v: [0, 0, w / 2 - .01], n: [0, -1, 0], l: [l, l * .965, l * .9] }); }
  function sillaTocador(M) { // silla de estilismo, mira a +z
    mete(cilindro(.29, .025, 40, .008), 'negro', M); mete(cilindro(.035, .36, 16), 'negro', por(M, pon(0, .02, 0))); mete(cilindro(.06, .1, 18), 'negro', por(M, pon(0, .3, 0)));
    mete(caja(.58, .035, .52, .016, .09), 'negro', por(M, pon(0, .4, 0))); mete(caja(.5, .11, .48, .05, .07), 'cuero', por(M, pon(0, .43, .01)));
    var B = por(M, pon(0, .5, -.25, 0, -.2)); mete(caja(.56, .46, .035, .016, .09), 'negro', por(B, pon(0, 0, -.02))); mete(caja(.49, .43, .09, .042, .07), 'cuero', por(B, pon(0, .01, .035)));
    var K = por(M, pon(0, .98, -.36, 0, -.1)); mete(caja(.42, .2, .03, .014, .09), 'negro', por(K, pon(0, 0, -.02))); mete(caja(.36, .17, .07, .033, .07), 'cuero', por(K, pon(0, .015, .03)));
    [-1, 1].forEach(function (s) { mete(caja(.075, .04, .36, .018, .08), 'cuero', por(M, pon(s * .32, .66, -.02))); mete(caja(.03, .26, .06, .01), 'negro', por(M, pon(s * .3, .42, -.1))); mete(tubo([[s * .13, .32, .1], [s * .13, .28, .3], [s * .13, .16, .42]], .009, 8, 6), 'negro', M); });
    [0, .05, .1].forEach(function (q) { mete(tubo([[-.15, .16 + q * .55, .42 - q * .7], [.15, .16 + q * .55, .42 - q * .7]], .008, 2, 6), 'negro', M); });
  }

  function cascaron(x0, x1, z0, z1, h, d, hu) { // suelo, techo y cuatro paredes; hu: huecos por lado
    piso(x0, x1, z0, z1, 0, 'suelo', d); cielo(x0, x1, z0, z1, h, 'placas', d > 30 ? 26 : 10);
    muro('+z', z0, x0, x1, h, 'muroSuite', d); if (!hu.abierto) muro('-z', z1, x0, x1, h, 'muroSuite', d);
    muro('+x', x0, z0, z1, h, 'muroSuite', d, hu.x0 !== undefined ? { huecos: [hueco(z1 - hu.x0 - PW / 2, 0, PW, PH)] } : null);
    muro('-x', x1, z0, z1, h, 'muroSuite', d, hu.x1 !== undefined ? { huecos: [hueco(hu.x1 - PW / 2 - z0, 0, PW, PH)] } : null);
  }
  CUARTOS.forEach(function (c, i) {
    var s = c.lado, z = (c.z0 + c.z1) / 2, X = s * X1; if (c.n === '114') return;
    cascaron(s < 0 ? X0 : A, s < 0 ? -A : X1, c.z0, c.z1, C.h, 18, s < 0 ? { x1: c.puerta } : { x0: c.puerta }); basto = 2.6;
    bajo(pon(X, 0, z, -s * PI / 2), 1.9, { lavabo: -.4 }); alto(pon(X, 0, z, -s * PI / 2), 1.9, 1.5, .7, .33, i % 2 ? ['mate', 'roble'] : ['roble', 'mate']);
    if (i % 2) { sillaTocador(pon(s * 3.0, 0, c.z0 + .95, PI)); espejoNegro(pon(s * 3.0, .25, c.z0), .8, 1.9); } else { camilla(pon(s * 2.9, 0, c.z0 + .85, -s * PI / 2)); taburete(s * 3.9, c.z0 + 1.7); }
    [2.0, 4.0].forEach(function (x) { placa(s * x, z, C.h, .58, 9.5); }); basto = 1;
  });
  (function () { // suite de la fachada, con ventana a la calle
    cascaron(FR.x0, FR.x1, FR.z0, FR.z1, L.h, 18, { x1: FR.puerta, abierto: true }); basto = 2.6;
    [1.7, 3.6].forEach(function (z) { espejoNegro(pon(FR.x0, .3, z, PI / 2), .85, 1.9); sillaTocador(pon(FR.x0 + 1.0, 0, z, -PI / 2)); }); bajo(pon(-3.8, 0, 0), 2.4, { lavabo: .6 }); alto(pon(-3.8, 0, 0), 2.4, 1.5, .7, .33, ['roble', 'mate']); butaca(-3.3, 5.1, 2.4);
    [1.6, 3.6, 5.2].forEach(function (z) { placa(-3.8, z, L.h, .58, 11); }); basto = 1;
  })();

  /* Suite 114: la que se visita. Muebles según el vídeo */
  con({ zona: 'suite' }, function () {
    var x0 = S.x0, z0 = S.z0, z1 = S.z1, H = S.h, fondo = function (z, y) { return pon(x0, y || 0, z, PI / 2); }, i;
    cascaron(x0, S.x1, z0, z1, H, 52, { x1: -4.8 }); [[-4.1, -5.2], [-2.2, -5.2]].forEach(function (p) { placa(p[0], p[1], H, .58, 12.5); });
    /* armario alto y espejo de marco negro */
    var F = fondo(z0 + .34); mete(caja(.6, 2.3, .48, .004), 'mate', por(F, pon(0, 0, .245))); [[.04, 1.42], [1.47, .82]].forEach(function (d) { mete(caja(.59, d[1], .018, .003, .15), 'mate', por(F, pon(0, d[0], .495))); }); mete(caja(.014, 2.3, .5, .003, .15), 'roble', por(F, pon(-.307, 0, .25)));
    espejoNegro(fondo(z0 + 1.16, .1), .82, 2.1);
    /* encimera con luz bajo los armarios */
    var E = pon(x0 + 1.3, 0, z1, PI), en = function (x, y, z, ry) { return por(E, pon(x, y, z, ry)); };
    bajo(E, 2.56, { lavabo: -.75 }); alto(por(E, pon(.33, 0, 0)), 1.9, 1.5, .72, .32, ['roble', 'mate']); mete(caja(1.8, .012, .02, .002, .25), 'fria', en(.33, 1.486, .06), { fuerza: 150 });
    luz({ tipo: 'rect', c: [x0 + .97, 1.48, z1 - .07], u: [.9, 0, 0], v: [0, 0, .014], n: [0, -1, 0], l: [47, 49, 48] });
    [[.2, .1, .036, 'cuarzo'], [.29, .17, .024, 'greige'], [.36, .14, .028, 'cristal'], [.44, .2, .022, 'mate'], [.51, .12, .026, 'ambar'], [.59, .16, .024, 'cristal'], [.67, .09, .03, 'oscuro']].forEach(function (b, k) { mete(cilindro(b[2], b[1], 16), b[3], en(b[0], .895, .13 + (k % 2) * .05)); mete(cilindro(b[2] * .5, .035, 10, .002), k % 2 ? 'negro' : 'laton', en(b[0], .895 + b[1], .13 + (k % 2) * .05)); });
    mete(torno([[0, .008], [.05, .008], [.09, .04], [.105, .075], [.098, .075], [.082, .042], [.045, .016], [0, .016]], 32), 'laton', en(.92, .895, .24)); mete(caja(.3, .014, .2, .006), 'laton', en(.45, .895, .36)); mete(caja(.17, .23, .012, .005), 'aluminio', en(-.1, .905, .13, .2)); mete(new T.PlaneGeometry(.145, .2), 'espejo', en(-.1, 1.02, .13, .2).multiply(pon(0, 0, .009)));
    mete(new T.PlaneGeometry(1.24, .31, 8, 2), 'muroSuite', pon(-3.66, 1.79, z0 + .02), { capa: 'rotulo:nombre', uv: true });

    /* Facial, como en el vídeo */
    con({ conf: 1 }, function () {
      var M = pon(-3.22, 0, z0 + .92, PI / 2); camilla(M); taburete(-4.45, z0 + 1.62);
      mete(torno([[0, 0], [.17, 0], [.175, .02], [.03, .035], [0, .035]], 30), 'aluminio', pon(-3.72, 0, z0 + 1.66)); mete(cilindro(.013, 1.12, 10), 'aluminio', pon(-3.72, .03, z0 + 1.66));
      var arcoL = [], arcoI = [], k; for (k = 0; k <= 22; k++) { var a = PI * (.02 + .9 * k / 22), c = Math.cos(a), n = Math.sin(a); arcoL.push([-3.72, 1.15 + n * .46, z0 + .98 + c * .68]); arcoI.push([-3.72, 1.137 + n * .445, z0 + .98 + c * .665]); }
      mete(tubo(arcoL, .02, 44, 10), 'aluminio'); mete(tubo(arcoI, .012, 44, 8), 'fria', null, { fuerza: 200 }); luz({ tipo: 'rect', c: [-3.72, 1.55, z0 + .95], u: [0, 0, .3], v: [.015, 0, 0], n: [0, -1, 0], l: [60, 61, 60] });
    });
    /* Cabello */
    con({ conf: 2 }, function () {
      pivotes.silla = [-3.85, 0, z0 + 1.16]; con({ g: 'silla' }, function () { sillaTocador(pon(-3.85, 0, z0 + 1.16, -PI / 2)); });
      var M = pon(-2.75, 0, z0 + .3); [.12, .42, .72].forEach(function (y) { mete(caja(.42, .02, .34, .004), 'negro', por(M, pon(0, y, 0))); }); [[-.2, -.16], [.2, -.16], [-.2, .16], [.2, .16]].forEach(function (p) { mete(cilindro(.009, .84, 8), 'negro', por(M, pon(p[0], .04, p[1]))); });
      [[-.13, .16, 'ambar'], [-.05, .2, 'mate'], [.04, .14, 'cristal'], [.12, .18, 'oscuro']].forEach(function (b) { mete(cilindro(.028, b[1], 14), b[2], por(M, pon(b[0], .74, -.05))); }); [.44, .14].forEach(function (y) { for (var j = 0; j < 4; j++) mete(caja(.3, .035, .24, .014), j % 2 ? 'manta' : 'sabana', por(M, pon(0, y + j * .037, 0))); });
    });
  });

  /* ---------- Cortes y exterior: lo que se ve desde arriba ---------- */
  function tapa(x0, x1, z0, z1, y, hu) { var s = forma(x1 - x0, z1 - z0); hu.forEach(function (h) { s.holes.push(hueco(h[0] - x0, z1 - h[3], h[1] - h[0], h[3] - h[2])); }); var g = new T.ShapeGeometry(s), m = new T.Matrix4().makeBasis(new V3(1, 0, 0), new V3(0, 0, -1), new V3(0, 1, 0)); m.setPosition(x0, y, z1); mete(g, 'corte', m); }
  var XE = X1 + .2, ZT = -10.5, ZD = L.z1 + .16;
  tapa(-XE, XE, 0, ZD, L.h, [[L.x0, L.x1, .0001, L.z1 + .04], [FR.x0, FR.x1, .0001, L.z1 + .04]]);
  tapa(-XE, XE, ZT, 0, HM, CUARTOS.map(function (c) { return c.lado < 0 ? [X0, -A, c.z0, c.z1] : [A, X1, c.z0, c.z1]; }).concat([[C.x0, C.x1, ZA, -.0001], [C.x0, C.x1, C.z0, ZA - .16]]));
  (function () {
    function lado(inv) { var s = new T.Shape(), a = ZD - ZT, b = ZD; if (inv) { s.moveTo(0, -.06); s.lineTo(a, -.06); s.lineTo(a, L.h); s.lineTo(a - b, L.h); s.lineTo(a - b, HM); s.lineTo(0, HM); } else { s.moveTo(0, -.06); s.lineTo(a, -.06); s.lineTo(a, HM); s.lineTo(b, HM); s.lineTo(b, L.h); s.lineTo(0, L.h); } return s; }
    cara([XE, 0, ZD], [0, 0, -1], [0, 1, 0], ZD - ZT, L.h, 'fachada', 10, { ext: true, forma: lado(false) }); cara([-XE, 0, ZT], [0, 0, 1], [0, 1, 0], ZD - ZT, L.h, 'fachada', 10, { ext: true, forma: lado(true) });
    muro('-z', ZT, -XE, XE, HM, 'fachada', 10, { ext: true }); cara([XE, HM, 0], [-1, 0, 0], [0, 1, 0], 2 * XE, L.h - HM, 'fachada', 14, { ext: true }); mete(new T.PlaneGeometry(2 * XE, .06), 'corte', pon(0, -.03, ZD));
  })();
  var SALAS = CUARTOS.map(function (c) { return c.lado < 0 ? [X0 - .1, -A + .06, c.z0 - .06, c.z1 + .06] : [A - .06, X1 + .1, c.z0 - .06, c.z1 + .06]; }).concat([[FR.x0 - .1, FR.x1 + .06, -.01, L.z1 + .1]]);

  /* ---------- Salida ---------- */
  var mallas = Array.from(cubos.values()).map(function (c) {
    return Object.assign(c, { pos: new Float32Array(c.pos), nor: new Float32Array(c.nor), col: new Uint8Array(c.col), pro: new Uint8Array(c.pro), uv: c.uv.length ? new Float32Array(c.uv) : null, idx: new Uint32Array(c.idx), n: c.pos.length / 3 });
  });
  /* Reparto del mapa de luz: primero la suite (se guarda dos veces, una por servicio) */
  var ANCHO = 1024, M = 2, y = 0, x = 0, fila = 0, altoSuite = 0;
  ['suite', 'casa'].forEach(function (z) {
    parches.filter(function (p) { return (p.zona === 'pasillo' ? 'casa' : p.zona) === z; }).sort(function (a, b) { return b.h * b.dens - a.h * a.dens; }).forEach(function (p) {
      p.tw = Math.ceil(p.w * p.dens) + 2 * M; p.th = Math.ceil(p.h * p.dens) + 2 * M;
      if (x + p.tw > ANCHO) { y += fila; x = 0; fila = 0; }
      p.px = x; p.py = y; x += p.tw; fila = Math.max(fila, p.th);
    });
    y += fila; x = 0; fila = 0; if (z === 'suite') altoSuite = y;
  });
  var mapa = { ancho: ANCHO, alto: y, altoSuite: altoSuite, margen: M };
  mallas.forEach(function (c) {
    if (!c.mapa) return; c.uvL = new Float32Array(c.n * 2);
    for (var i = 0; i < c.n; i++) { var p = parches[c.parche[i]]; c.uvL[i * 2] = (p.px + M + c.uv[i * 2] / p.w * (p.tw - 2 * M)) / ANCHO; c.uvL[i * 2 + 1] = (p.py + M + c.uv[i * 2 + 1] / p.h * (p.th - 2 * M)) / mapa.alto; }
    c.uv = null;
  });
  return { mallas: mallas, parches: parches, luces: luces, pivotes: pivotes, mapa: mapa, patrones: P, cuartos: CUARTOS.concat([{ n: '101' }]), salas: SALAS };
}
