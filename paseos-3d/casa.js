/* La Casa: geometría, colores y luces de la maqueta.
   La usan dos programas: la página (para dibujarla) y el horno (herramientas/, para calcular la luz).
   Sede de Pembroke Pines. Medidas en metros y ESTIMADAS a partir de las fotos de suitehouseandco.com. */

export const MEDIDAS = {
  lobby: { x0: -5.8, x1: 4.3, z0: 0, z1: 8.6, h: 3.6 },
  pasillo: { x0: -.85, x1: .85, z0: -9.6, z1: 0, h: 3.6 },
  suite: { x0: -5.3, x1: -.97, z0: -6.52, z1: -3.42, h: 2.75 }
};

export function construir(T) {
  var V2 = T.Vector2, V3 = T.Vector3, PI = Math.PI;
  var estado = 20261228;
  function azar() { estado = (estado + 0x6D2B79F5) | 0; var t = Math.imul(estado ^ (estado >>> 15), 1 | estado); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  function entre(a, b) { return a + (b - a) * azar(); }

  /* color sRGB, rugosidad 0-1, metal 0-1, patrón de la superficie */
  var P = { liso: 0, estuco: 1, baldosa: 2, madera: 3, rizo: 4, acanalado: 5, piedra: 6, luz: 7, corte: 8, terreno: 9, espejo: 10, hoja: 11, mimbre: 12, cortina: 13, placas: 14, pintura: 15, curvo: 16, rejilla: 17 };
  var MAT = {
    estuco: [0xdad2c9, .85, 0, P.estuco], estucoClaro: [0xe2dcd3, .85, 0, P.estuco], curvo: [0xd8d0c7, .85, 0, P.curvo], techo: [0xeae6e0, .95, 0, P.liso], suelo: [0xdbd5ce, .11, 0, P.baldosa],
    muroSuite: [0xebe7e1, .9, 0, P.pintura], muroFondo: [0xccc6b8, .9, 0, P.pintura], placas: [0xefeeea, .95, 0, P.placas], rejilla: [0xc9c8c3, .7, 0, P.rejilla],
    blanco: [0xf4f2ec, .4, 0, P.liso], mate: [0xf0eee8, .5, 0, P.liso], cuarzo: [0xe0dcd5, .2, 0, P.piedra], mostrador: [0xd0cabf, .8, 0, P.estuco], zocalo: [0x8f8a80, .6, 0, P.liso], gris: [0xaaa399, .6, 0, P.madera], pantalla: [0xe6e2d9, .85, 0, P.liso],
    travertino: [0xcfc2ad, .5, 0, P.piedra], roble: [0xbf9b70, .55, 0, P.madera], rizo: [0xe9e3d9, .95, 0, P.rizo], crema: [0xe5dccd, .9, 0, P.rizo], taupeCuero: [0x857866, .45, 0, P.liso], terciopelo: [0x37402f, .75, 0, P.liso], mimbre: [0x5d4430, .85, 0, P.mimbre], yute: [0xcbb794, .95, 0, P.mimbre],
    sabana: [0xf5f4f0, .95, 0, P.liso], manta: [0xe3ddd1, .95, 0, P.rizo], ambar: [0xb0802f, .2, 0, P.liso], cristal: [0xd9e2df, .12, 0, P.liso], azulado: [0xa9bfd3, .5, 0, P.liso], salvia: [0x6b7361, .5, 0, P.liso],
    laton: [0xb98d4f, .28, 1, P.liso], aluminio: [0xbababa, .38, .45, P.liso], cromo: [0xd2d2d0, .18, 1, P.liso], negro: [0x1f1d1c, .42, 0, P.liso], oscuro: [0x3b3734, .55, 0, P.liso], pata: [0x8c8377, .85, 0, P.estuco],
    corteza: [0x6f5b46, .9, 0, P.liso], hoja: [0x55653f, .6, 0, P.hoja], hoja2: [0x758456, .6, 0, P.hoja], pampa: [0xc2a78b, .95, 0, P.hoja], pampaClara: [0xd9c4a9, .95, 0, P.hoja], libro: [0xd8cbb7, .8, 0, P.liso],
    marco: [0xe3e3df, .4, .3, P.liso], bronce: [0x4b4039, .6, 0, P.liso], taupe: [0xb5aca1, .9, 0, P.pintura], cristalAlto: [0x74889b, .3, 0, P.liso], piedraMuro: [0xc6b8a4, .9, 0, P.piedra], seto: [0x36482b, .9, 0, P.liso], verde: [0x5a7a3c, .7, 0, P.hoja], verde2: [0x7b9a4e, .7, 0, P.hoja], palma: [0x4d7038, .7, 0, P.hoja], tronco: [0xa79c8c, .9, 0, P.piedra],
    calida: [0xffe6c2, 1, 0, P.luz], blanca: [0xfff8ee, 1, 0, P.luz], fria: [0xf1f8f8, 1, 0, P.luz], esmerilado: [0xe2f0f6, 1, 0, P.luz], corte: [0xb9b2a5, 1, 0, P.corte], fachada: [0xcbc4b8, .9, 0, P.estuco],
    terreno: [0xfaf7f1, 1, 0, P.terreno], espejo: [0xf2f2ee, .02, 1, P.espejo], e1: [0xc98a86, .25, 0, P.liso], e2: [0x7d2f35, .25, 0, P.liso], e3: [0xe3c3ae, .25, 0, P.liso], e4: [0xb0496a, .25, 0, P.liso], e5: [0x47699c, .25, 0, P.liso], e6: [0xd98f3d, .25, 0, P.liso]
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
     Sede de Pembroke Pines, según las fotos de su web: fachada con marquesina, mostrador contra la pared del nombre,
     pared curva enfrente, sala con estantes en arco, puerta 116 (Rio) y pasillo a la derecha de los arcos.
     Medidas, uniones entre espacios y número de suites sin confirmar. */
  var H = MEDIDAS.lobby.h, C = MEDIDAS.pasillo, S = MEDIDAS.suite, A = .97, PW = 1.05, PH = 2.3;
  var NX = -.95, ZN = 3.7, ZF = MEDIDAS.lobby.z1, CX = -4.85, R = 2.3, CC = [CX - R, 4.2], ZB = CC[1] + R, XL = MEDIDAS.lobby.x0, XR = MEDIDAS.lobby.x1, XF = -8, ZP = C.z0, XS = S.x0, HS = S.h;
  var CUARTOS = [
    { n: '112', lado: -1, z0: -3.3, z1: -.34, puerta: -1.35 }, { n: '110', lado: -1, z0: S.z0, z1: S.z1, puerta: -4.35 }, { n: '108', lado: -1, z0: -9.6, z1: -6.64, puerta: -7.7 },
    { n: '111', lado: 1, z0: -3.2, z1: -.2, puerta: -1.9 }, { n: '109', lado: 1, z0: -6.4, z1: -3.32, puerta: -4.95 }, { n: '107', lado: 1, z0: -9.6, z1: -6.52, puerta: -7.6 }
  ];

  piso(-20, 16, -20, 19, -.06, 'terreno', 7, { ext: true, capa: 'terreno' });

  /* ---------- Piezas ---------- */
  function planta(pts, ox, oz, sg) { var s = new T.Shape(); pts.forEach(function (p, i) { var a = p[0] - ox, b = sg * (p[1] - oz); if (i) s.lineTo(a, b); else s.moveTo(a, b); }); return s; }
  function vuelta(r, n) { var o = [], i; for (i = 0; i <= n; i++) { var a = PI / 2 * i / n; o.push([CC[0] + Math.cos(a) * r, CC[1] + Math.sin(a) * r]); } return o; }
  function muroCurvo(r, z0, s, mat, h, paso) { // pared en planta curva; s = 1 mira hacia fuera
    var q = [], i, j, n = Math.max(2, Math.round((CC[1] - z0) / paso)), m = Math.round(h / paso), pos = [], nor = [], idx = [];
    for (i = 0; i < n; i++) q.push([CC[0] + r, z0 + (CC[1] - z0) * i / n, 1, 0]);
    n = Math.round(r * PI / 2 / paso); for (i = 0; i <= n; i++) { var a = PI / 2 * i / n; q.push([CC[0] + Math.cos(a) * r, CC[1] + Math.sin(a) * r, Math.cos(a), Math.sin(a)]); }
    n = 6; for (i = 1; i <= n; i++) q.push([CC[0] + (XF - CC[0]) * i / n, CC[1] + r, 0, 1]);
    q.forEach(function (p) { for (j = 0; j <= m; j++) { pos.push(p[0], h * j / m, p[1]); nor.push(p[2] * s, 0, p[3] * s); } });
    for (i = 0; i < q.length - 1; i++) for (j = 0; j < m; j++) { var k = i * (m + 1) + j, b = k + m + 1; if (s > 0) idx.push(k, k + 1, b, b, k + 1, b + 1); else idx.push(k, b, k + 1, b, b + 1, k + 1); }
    mete(geo(pos, nor, idx), mat);
  }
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
  function jarron(x, z, h, mat, plumas, largo, giro) {
    mete(torno([[0, 0], [.07, 0], [.092, .012], [.1, .05], [.1, h * .3], [.1, h * .7], [.098, h * .8], [.075, h * .87], [.05, h * .92], [.046, h * .96], [.055, h], [.042, h], [.036, h * .95], [0, h * .92]], 30), mat, pon(x, 0, z)); espiga(x, h * .92, h, z, plumas, largo, giro, 1);
  }
  function espiga(x, y0, h, z, plumas, largo, giro, k) { // plumeros de pampa
    var B = lote(), D = lote(), i, j;
    for (i = 0; i < plumas; i++) {
      var a = giro * 2 + i * 2.2, c = Math.cos(a), s = Math.sin(a), ab = .5 * largo * entre(.7, 1.15);
      var cv = new T.CatmullRomCurve3([new V3(x, y0, z), new V3(x + c * .04 * k, h + largo * .3, z + s * .04 * k), new V3(x + c * ab * .6, h + largo * .75, z + s * ab * .6), new V3(x + c * ab * 1.2, h + largo * entre(.85, 1.05), z + s * ab * 1.2)]);
      mete(tubo(cv.getPoints(6), .003 * k, 8, 4), 'pampa');
      for (j = 0; j < (k < 1 ? 70 : 190); j++) {
        var t = .26 + .74 * Math.pow(azar(), .8), p = cv.getPoint(t), d = cv.getTangent(t), r = new V3(entre(-1, 1), entre(-1, 1), entre(-1, 1)).normalize(), e = Math.sin(Math.min(1, (t - .24) / .76 * 1.05) * PI * .86 + .3);
        r.addScaledVector(d, -r.dot(d)).normalize(); var dir = d.clone().multiplyScalar(1.1).add(r.clone().multiplyScalar(.85)); dir.y -= .3; dir.normalize();
        hoja(j % 3 ? B : D, p, dir, largo * .34 * (.45 + e * .6) * entre(.7, 1.2), .012 * k, r.clone().addScaledVector(new V3(0, 1, 0), .6).normalize());
      }
    }
    hojas(B.pos, B.nor, B.idx, 'pampa'); hojas(D.pos, D.nor, D.idx, 'pampaClara');
  }
  function aplique(x, y, z, ry) { // globo sobre brazo de latón, sale hacia +z local
    var M = pon(x, y, z, ry);
    mete(cilindro(.045, .018, 20, .004), 'laton', por(M, pon(0, -.12, 0, 0, PI / 2)));
    mete(tubo([[0, -.12, .015], [0, -.12, .06], [0, -.115, .1], [0, -.06, .115], [0, -.045, .115]], .009, 10, 6), 'laton', M);
    mete(cilindro(.03, .02, 16, .004), 'laton', por(M, pon(0, -.06, .115)));
    mete(bola(.07, 20), 'calida', por(M, pon(0, .025, .115)), { fuerza: 120 });
    var c = new V3(0, .025, .115).applyMatrix4(M); luz({ tipo: 'bola', c: c.toArray(), r: .07, l: [15, 12, 8.4] });
  }
  function gota(x, y, z, ry) { // aplique de latón en forma de gota, con globo
    var M = pon(x, y, z, ry), q = [[0, 0], [.03, -.07], [.066, -.16], [.09, -.245], [.068, -.318], [0, -.345], [-.068, -.318], [-.09, -.245], [-.066, -.16], [-.03, -.07]].map(function (p) { return new V3(p[0], p[1], .085); });
    mete(cilindro(.05, .02, 22, .004), 'laton', por(M, pon(0, 0, 0, 0, PI / 2))); mete(cilindro(.018, .09, 14, .004), 'laton', por(M, pon(0, 0, 0, 0, PI / 2))); mete(cilindro(.013, .075, 12, .003), 'laton', por(M, pon(0, -.02, .085)));
    mete(new T.TubeGeometry(new T.CatmullRomCurve3(q, true, 'catmullrom', .5), 60, .0075, 7, true), 'laton', M);
    mete(bola(.056, 20), 'calida', por(M, pon(0, -.272, .085)), { fuerza: 120 });
    var c = new V3(0, -.272, .085).applyMatrix4(M); luz({ tipo: 'bola', c: c.toArray(), r: .056, l: [17, 13.6, 9.4] });
  }
  function butaca(x, z, ry) { // tres apoyos gruesos y respaldo en herradura
    var M = pon(x, 0, z, ry), k = PI / 180;
    mete(barrido(perfil(.13, .25, .055, .07), .33, -215 * k, 35 * k, 40, .05), 'rizo', por(M, pon(0, .47, 0)));
    [[-160, .13], [-20, .13], [-90, .15]].forEach(function (a) { var c = a[0] * k; mete(caja(.13, .56, a[1] + .05, .045, .08), 'rizo', por(M, pon(Math.cos(c) * .33, 0, Math.sin(c) * .33, -c + (a[0] === -90 ? 0 : 0)))); });
    mete(torno([[0, 0], [.18, 0], [.245, .012], [.275, .05], [.275, .1], [.25, .145], [.18, .16], [.09, .165], [0, .165]], 36), 'rizo', por(M, pon(0, .29, .0)));
  }
  function sofa(M) { // recto, con los extremos redondos
    var k = PI / 180, pf = perfil(.3, .7, .14, .07);
    mete(caja(1.0, .37, .8, .13, .07), 'rizo', por(M, pon(-.49, .06, .02))); mete(caja(1.0, .37, .8, .13, .07), 'rizo', por(M, pon(.49, .06, .02)));
    mete(caja(1.62, .7, .3, .14, .07), 'rizo', por(M, pon(0, .04, -.33)));
    mete(barrido(pf, .3, -100 * k, 42 * k, 26, .14), 'rizo', por(M, pon(.74, .04, -.03))); mete(barrido(pf, .3, (180 - 42) * k, 280 * k, 26, .14), 'rizo', por(M, pon(-.74, .04, -.03)));
    mete(caja(.3, .56, .42, .14, .07), 'rizo', por(M, pon(1.04, .04, .16))); mete(caja(.3, .56, .42, .14, .07), 'rizo', por(M, pon(-1.04, .04, .16)));
  }
  function puertaLisa(M, w) { // puerta blanca de servicio
    [-1, 1].forEach(function (s) { mete(caja(.055, 2.16, .05, .004, .3), 'mate', por(M, pon(s * (w / 2 + .03), 0, .02))); }); mete(caja(w + .11, .055, .05, .004, .3), 'mate', por(M, pon(0, 2.13, .02)));
    mete(caja(w - .012, 2.12, .03, .004, .16), 'mate', por(M, pon(0, .008, .017))); mete(cilindro(.026, .012, 16, .003), 'aluminio', por(M, pon(-w / 2 + .08, 1.0, .03, 0, PI / 2))); mete(tubo([[-w / 2 + .08, 1.0, .06], [-w / 2 + .2, 1.0, .06]], .009, 3, 8), 'aluminio', M);
  }

  /* ---------- Vestíbulo: suelo, techo y paredes ---------- */
  var BORDE = [[XF, ZF + .1], [NX, ZF + .1], [NX, ZN], [XR, ZN], [XR, 0], [XL, 0], [XL, ZN], [CX, ZN]].concat(vuelta(R, 26), [[XF, ZB]]);
  cara([XF, 0, ZF + .1], [1, 0, 0], [0, 0, -1], XR - XF, ZF + .1, 'suelo', 40, { forma: planta(BORDE, XF, ZF + .1, -1) });
  cara([XF, H, 0], [1, 0, 0], [0, 0, 1], XR - XF, ZF + .1, 'techo', 20, { forma: planta(BORDE, XF, 0, 1) });
  muro('-x', NX, ZN, ZF, H, 'estuco', 44);
  muro('+x', XF, ZB, ZF, H, 'estuco', 20);
  muroCurvo(R, ZN, 1, 'curvo', H, .08);
  muro('-z', ZN, XL, CX, H, 'estuco', 24);
  var DR = { z: 2.78, w: 1.04, h: 3.02 };
  muro('+x', XL, 0, ZN, H, 'estuco', 36, { huecos: [hueco(ZN - DR.z - DR.w / 2, 0, DR.w, DR.h)] });
  muro('-x', XR, 0, ZN, H, 'estuco', 36); muro('-z', ZN, NX, XR, H, 'estuco', 24);
  /* panel de los tres arcos con estantes */
  var PA = { x0: -4.8, x1: -1.1, h: 3.0, z: .1 }, ARC = [-4.47, -3.39, -2.31], AW = .88, AH = 2.6, AY = .14;
  muro('+z', 0, XL, C.x0, H, 'estuco', 34, { huecos: [hueco(PA.x0 - XL, 0, PA.x1 - PA.x0, PA.h)] });
  cara([PA.x0, 0, PA.z], [1, 0, 0], [0, 1, 0], PA.x1 - PA.x0, PA.h, 'estucoClaro', 46, { huecos: ARC.map(function (x) { return arco(x - PA.x0, AY, AW, AH); }) });
  ARC.forEach(function (x) { nicho(pon(0, 0, PA.z), x, AY, AW, AH, .3, 'estucoClaro', 46); });
  cara([PA.x1, 0, PA.z], [0, 0, -1], [0, 1, 0], PA.z, PA.h, 'estucoClaro', 40); cara([PA.x0, 0, 0], [0, 0, 1], [0, 1, 0], PA.z, PA.h, 'estucoClaro', 40); piso(PA.x0, PA.x1, 0, PA.z, PA.h, 'estucoClaro', 30);
  /* arcos con apliques, al otro lado del pasillo */
  var ARI = [1.2, 2.2, 3.2], IW = .74;
  muro('+z', 0, C.x1, XR, H, 'estuco', 40, { huecos: ARI.map(function (x) { return arco(x - C.x1, AY, IW, 2.45); }) });
  ARI.forEach(function (x) { nicho(pon(0, 0, 0), x, AY, IW, 2.45, .08, 'estuco', 40); aplique(x + IW / 2, 1.9, -.08, 0); });
  [18, 52].forEach(function (g) { var a = g * PI / 180, c = Math.cos(a), s = Math.sin(a); gota(CC[0] + c * R, 2.12, CC[1] + s * R, Math.atan2(c, s)); });

  /* focos del techo */
  [[-7.0, 7.5], [-5.1, 7.5], [-3.6, 7.9], [-1.75, 7.6], [-4.1, 6.1], [-1.55, 6.3], [-1.55, 4.7], [-4.0, 4.6], [-4.45, 1.0], [-2.95, .95], [-1.5, 1.0], [-5.0, 2.5], [-3.1, 2.75], [-1.2, 2.7], [.55, 2.4], [1.55, 1.05], [2.6, 1.05], [2.1, 2.7], [3.45, 2.5]].forEach(function (p) { ojo(p[0], H, p[1], 92); });
  /* rejillas de aire */
  [[-4.0, 3.4], [1.0, 3.2]].forEach(function (p) { mete(caja(.36, .012, .2, .003, .4), 'mate', pon(p[0], H - .012, p[1])); [0, 1, 2, 3].forEach(function (i) { mete(caja(.3, .008, .018, .001, .4), 'oscuro', pon(p[0], H - .018, p[1] - .057 + i * .038)); }); });

  /* ---------- Fachada ---------- */
  var PX = -2.9, ZG = ZF + .1, MX = [XF - .08, -6.95, -5.9, -4.85, PX - 1.06, PX + 1.06, NX + .06, .5, 1.8, 3.1, XR + .08];
  con({ zona: 'fuera' }, function () {
    var x0 = XF - .15, x1 = XR + .15, W = x1 - x0, xc = (x0 + x1) / 2, i, zf = ZG + .12;
    MX.forEach(function (x, i) { var g = i === 4 || i === 5 ? .13 : .06; mete(caja(g, 3.32, .12, .005, .4), 'marco', pon(x, 0, ZG)); mete(caja(g, .86, .1, .005, .4), 'marco', pon(x, 3.86, zf)); });
    for (i = 0; i < MX.length - 1; i++) {
      var w = MX[i + 1] - MX[i], cx = (MX[i] + MX[i + 1]) / 2, p = i === 4;
      if (!p) mete(caja(w, .1, .1, .005, .5), 'marco', pon(cx, 0, ZG)); mete(caja(w, .07, .1, .005, .5), 'marco', pon(cx, 2.4, ZG)); mete(caja(w, .08, .1, .005, .5), 'marco', pon(cx, 3.24, ZG));
      mete(new T.PlaneGeometry(w, p ? .84 : 3.3), 'blanco', pon(cx, p ? 2.86 : 1.65, ZG), { capa: 'vidrio', uv: true, fuerza: 0 });
    }
    /* marquesina, ventanas altas y muro con el nombre */
    mete(caja(W + .4, .5, 1.45, .012, .45), 'bronce', pon(xc, 3.32, zf + .7));
    mete(caja(W - .1, .84, .05, .004, .5), 'cristalAlto', pon(xc, 3.86, zf - .03)); [3.8, 4.68].forEach(function (y) { mete(caja(W, .08, .12, .005, .5), 'marco', pon(xc, y, zf)); });
    mete(caja(W, 2.7, .34, .006, .4), 'taupe', pon(xc, 4.74, zf - .1)); mete(caja(W + .16, .12, .46, .01, .5), 'bronce', pon(xc, 7.42, zf - .1));
    mete(new T.PlaneGeometry(5.6, 1.2, 14, 4), 'blanco', pon(-2.4, 6.12, zf + .085), { capa: 'rotulo:fachada', uv: true });
    mete(caja(1.5, 7.9, 1.1, .01, .3), 'piedraMuro', pon(x1 + .8, 0, ZG - .25));
    mete(new T.PlaneGeometry(.62, .155), 'blanco', pon(PX, 2.8, ZG + .03), { capa: 'rotulo:local', uv: true });
    /* setos */
    [[-8.0, -4.7], [-.9, 4.5]].forEach(function (s) {
      var B = lote(), D = lote(), n = Math.round((s[1] - s[0]) * 330), z = ZG + 2.55; mete(caja(s[1] - s[0], .42, .5, .12, .25), 'seto', pon((s[0] + s[1]) / 2, 0, z));
      for (i = 0; i < n; i++) { var f = azar(), u = entre(-1, 1), d = f < .5 ? new V3(entre(-.3, .3), 1, entre(-.4, .4)) : new V3(entre(-.4, .4), .5, azar() < .75 ? 1 : -1); d.normalize(); hoja(i % 3 ? B : D, new V3(entre(s[0], s[1]), f < .5 ? .4 : entre(.05, .4), z + (f < .5 ? u * .25 : Math.sign(d.z) * .24)), d.clone().add(new V3(entre(-.7, .7), entre(-.2, .6), entre(-.7, .7))).normalize(), entre(.06, .1), entre(.04, .055), d.clone().add(new V3(0, .5, 0)).normalize()); }
      hojas(B.pos, B.nor, B.idx, 'verde'); hojas(D.pos, D.nor, D.idx, 'verde2');
    });
  });
  function palma(x, z, h, n, g) {
    var M = pon(x, 0, z), B = lote(), D = lote(), i, j; pivotes[g] = [x, 0, z];
    con({ g: g, zona: 'fuera' }, function () {
      mete(torno([[0, 0], [.2, 0], [.19, .3], [.165, h * .3], [.15, h * .6], [.14, h * .84], [.13, h * .86], [.12, h], [0, h]], 18), 'tronco', M); mete(torno([[0, 0], [.13, 0], [.14, .1], [.11, .55], [.06, .95], [0, 1.0]], 16), 'verde2', pon(x, h * .86, z));
      for (i = 0; i < n; i++) {
        var a = i * 2.39996, l = entre(1.75, 2.3), up = entre(.2, 1.15), c = Math.cos(a), s = Math.sin(a), y = h + .3, cv = new T.CatmullRomCurve3([new V3(x, y - .1, z), new V3(x + c * l * .35, y + up * .62, z + s * l * .35), new V3(x + c * l * .75, y + up * .55 - .1, z + s * l * .75), new V3(x + c * l, y + up * .1 - .55, z + s * l)]);
        mete(tubo(cv.getPoints(7), function (u) { return .018 * (1 - u * .8); }, 9, 4), 'verde2');
        for (j = 0; j < 74; j++) { var t = .12 + .88 * j / 74, p = cv.getPoint(t), d = cv.getTangent(t), e = new V3().crossVectors(d, new V3(0, 1, 0)).normalize().multiplyScalar(j % 2 ? 1 : -1), dir = e.clone().add(d.clone().multiplyScalar(.75)).add(new V3(0, -.42, 0)).normalize(); hoja(j % 5 ? B : D, p, dir, (.62 - Math.abs(t - .45) * .55) * entre(.85, 1.1), .034, new V3(e.x * .3, 1, e.z * .3).normalize()); }
      }
      hojas(B.pos, B.nor, B.idx, 'palma'); hojas(D.pos, D.nor, D.idx, 'verde2');
    });
  }
  palma(-7.1, ZG + 3.6, 4.1, 17, 'palma0'); palma(5.6, ZG + 3.0, 4.7, 17, 'palma1');
  /* hojas de la entrada, con el emblema */
  [[PX - 1, 1], [PX + 1, -1]].forEach(function (d, k) {
    var g = 'hojaPuerta' + k, W = .99; pivotes[g] = [d[0], 0, ZG];
    con({ g: g, zona: 'fuera' }, function () {
      var x = d[0], s = d[1], z = ZG;
      [.05, W - .05].forEach(function (q) { mete(caja(.1, 2.37, .05, .005, .5), 'marco', pon(x + s * q, .01, z)); }); [[.01, .2], [2.27, .11]].forEach(function (y) { mete(caja(W, y[1], .05, .005, .5), 'marco', pon(x + s * W / 2, y[0], z)); });
      mete(new T.PlaneGeometry(W, 2.3), 'blanco', pon(x + s * W / 2, 1.16, z), { capa: 'vidrio', uv: true, fuerza: 0 }); mete(new T.PlaneGeometry(.58, .58), 'blanco', pon(x + s * W / 2, 1.78, z + .012), { capa: 'rotulo:emblema', uv: true });
      mete(tubo([[x + s * (W - .06), .95, z + .03], [x + s * (W - .06), .98, z + .08], [x + s * (W - .06), 1.27, z + .08], [x + s * (W - .06), 1.3, z + .03]], .012, 24, 8), 'aluminio');
    });
  });
  luz({ tipo: 'rect', c: [-4.45, 1.7, ZF - .02], u: [3.4, 0, 0], v: [0, 1.6, 0], n: [0, 0, -1], l: [1.5, 1.54, 1.62] });

  /* ---------- Recepción ---------- */
  var DZ = 5.5;
  (function () { // mostrador curvo: frente alto y dos alas bajas
    var M = pon(NX - .3, 0, DZ, -PI / 2, 0, 0, .92), a = PI / 2, k = PI / 180;
    mete(barrido(perfil(.42, .07, .01), 1.66, a - 64 * k, a + 64 * k, 44), 'zocalo', M);
    mete(barrido(perfil(.15, 1.08, .012), 1.9, a - 34 * k, a + 34 * k, 40), 'mostrador', por(M, pon(0, .07, 0)));
    mete(barrido(perfil(.42, .045, .012), 1.8, a - 34.5 * k, a + 34.5 * k, 40), 'cuarzo', por(M, pon(0, 1.15, 0)));
    [-1, 1].forEach(function (s) {
      mete(barrido(perfil(.12, .72, .012), 1.84, a + s * 34 * k, a + s * 66 * k, 22), 'mostrador', por(M, pon(0, .07, 0)));
      mete(barrido(perfil(.74, .045, .012), 1.55, a + s * 30 * k, a + s * 66.4 * k, 22), 'cuarzo', por(M, pon(0, .8, 0)));
      mete(caja(.44, .7, .5, .006), 'mostrador', por(M, pon(s * 1.38, .07, .62)));
    });
    mete(barrido(perfil(.6, .04, .01), 1.5, a - 34 * k, a + 34 * k, 30), 'cuarzo', por(M, pon(0, .74, 0)));
    mete(caja(.52, .32, .02, .006), 'negro', por(M, pon(.35, .95, 1.42, PI, .12))); mete(caja(.2, .012, .15, .004), 'negro', por(M, pon(.35, .78, 1.42))); mete(cilindro(.014, .2, 10), 'negro', por(M, pon(.35, .78, 1.43)));
    /* silla de recepción */
    var Q = por(M, pon(-.1, 0, .72, .3)); mete(torno([[0, 0], [.17, 0], [.22, .015], [.25, .05], [.25, .09], [.2, .13], [0, .135]], 30), 'rizo', por(Q, pon(0, .42, 0))); mete(barrido(perfil(.09, .3, .042, .07), .27, -200 * k, 20 * k, 26, .1), 'rizo', por(Q, pon(0, .52, 0, PI))); mete(cilindro(.025, .4, 12), 'aluminio', por(Q, pon(0, .04, 0))); [0, 1, 2, 3, 4].forEach(function (i) { mete(caja(.03, .025, .27, .006), 'aluminio', por(Q, por(pon(0, .04, 0, i * PI * .4), pon(0, 0, .14)))); });
  })();
  mete(new T.PlaneGeometry(3.0, .5, 12, 2), 'estuco', pon(NX - .008, 2.06, 5.32, -PI / 2), { capa: 'rotulo:marca', uv: true });
  jarron(NX - .2, 3.98, 1.02, 'salvia', 6, .46, 0); jarron(NX - .2, 7.42, 1.02, 'salvia', 6, .46, 1);

  /* lámparas: cúpulas de yeso con el borde ondulado */
  [[-2.25, 2.76, 4.55, .27, 0], [-2.85, 2.3, 5.1, .3, 1.4], [-1.9, 2.74, 5.5, .27, 2.6], [-2.5, 2.42, 5.95, .25, 4], [-2.3, 2.8, 6.5, .33, 5.2]].forEach(function (p, k) {
    var x = p[0], y = p[1], z = p[2], r = p[3], g = 'lampara' + k; pivotes[g] = [x, H, z];
    con({ g: g }, function () {
      var h = r * 1.3, n = 12, pf = [], i, pi = [];
      for (i = 0; i <= n; i++) { var a = PI / 2 * i / n * 1.24; pf.push([Math.sin(a) * r, Math.cos(a) * h * .62]); } pi = pf.map(function (q) { return [q[0] * .955, q[1] - .014]; }).reverse();
      function ondula(gg) { var q = gg.attributes.position; for (i = 0; i < q.count; i++) { var X = q.getX(i), Y = q.getY(i), Z = q.getZ(i), a = Math.atan2(Z, X), f = Math.max(0, 1 - (Y + h * .22) / (h * .84)); q.setY(i, Y - f * f * r * (.24 + .3 * Math.sin(a + p[4]) + .08 * Math.sin(2 * a + p[4] * 2))); } gg.computeVertexNormals(); return gg; }
      mete(ondula(new T.LatheGeometry(pf.map(function (q) { return new V2(Math.max(q[0], .0001), q[1]); }).reverse(), 44)), 'pantalla', pon(x, y, z));
      mete(ondula(new T.LatheGeometry(pi.map(function (q) { return new V2(Math.max(q[0], .0001), q[1]); }).reverse(), 44)), 'calida', pon(x, y, z), { fuerza: 86 });
      mete(bola(.042, 14), 'blanca', pon(x, y - .03, z), { fuerza: 220 });
      mete(tubo([[x, y + h * .6, z], [x, (y + H) / 2, z], [x, H - .02, z]], .004, 4, 5), 'blanco'); mete(orienta(new T.LatheGeometry([new V2(.0001, 0), new V2(.046, 0), new V2(.05, .005), new V2(.05, .03)], 20)), 'blanco', pon(x, H - .03, z));
    });
    luz({ tipo: 'bola', c: [x, y - .09, z], r: .06, l: [64, 53, 38] });
  });

  /* ---------- Sala de espera ---------- */
  var OX = -3.4, OZ = 1.72; pivotes.olivo = [OX, 0, OZ];
  mete(cilindro(.6, .055, 52, .012), 'travertino', pon(OX, .4, OZ)); [0, 1, 2, 3].forEach(function (i) { var a = PI / 4 + i * PI / 2 + .3; mete(cilindro(.042, .4, 18), 'roble', pon(OX + Math.cos(a) * .46, 0, OZ + Math.sin(a) * .46)); });
  mete(torno([[0, .02], [.15, .02], [.2, .06], [.225, .14], [.215, .25], [.185, .34], [.17, .34], [0, .32]], 28), 'mimbre', pon(OX, 0, OZ));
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
  sofa(pon(XL + .56, 0, 1.12, PI / 2));
  butaca(-2.05, 2.72, -2.2); butaca(-1.42, 1.02, -1.2);
  mete(torno([[0, 0], [.075, 0], [.08, .01], [.062, .15], [0, .15]], 26), 'cromo', pon(-1.62, 0, 1.95)); mete(cilindro(.013, .42, 12), 'laton', pon(-1.62, .15, 1.95)); mete(cilindro(.17, .014, 34, .004), 'cristal', pon(-1.62, .565, 1.95)); mete(cilindro(.02, .035, 14, .004), 'laton', pon(-1.62, .578, 1.95));

  /* estantes y lo que hay en ellos */
  (function () {
    var Y = [.6, 1.08, 1.56, 2.04], z = -.05, lib = function (x, y, n, b) { for (var i = 0; i < n; i++) mete(caja(.24 - i * .015, .03, .16, .003), (b + i) % 2 ? 'libro' : 'negro', pon(x, y + i * .031, z, .06 * i)); };
    ARC.forEach(function (x) { Y.forEach(function (y) { mete(caja(AW - .004, .032, .27, .004, .09), 'estucoClaro', pon(x + AW / 2, y - .032, z - .012)); }); });
    var a = ARC[0] + AW / 2, b = ARC[1] + AW / 2, c = ARC[2] + AW / 2;
    mete(caja(.17, .22, .03, .004), 'oscuro', pon(a + .12, Y[1], z - .06, .2, -.12)); lib(a + .1, Y[0], 2, 0); vaso(pon(a - .16, Y[2], z), .055, .16, 'blanco', 'botella'); mete(torno([[0, 0], [.04, 0], [.1, .05], [.12, .08], [.11, .08], [.09, .05], [0, .02]], 26), 'travertino', pon(a + .15, Y[3], z));
    lib(b - .2, Y[2], 3, 1); mete(torno([[0, 0], [.055, 0], [.062, .01], [.062, .2], [.045, .235], [.036, .25], [.04, .29], [.03, .29], [0, .26]], 24), 'blanco', pon(b + .1, Y[1], z)); mete(caja(.2, .025, .14, .003), 'libro', pon(b + .22, Y[0], z)); mete(caja(.03, .2, .15, .003), 'negro', pon(b + .3, Y[0] + .025, z - .02, 0, 0, .12)); mete(cilindro(.07, .025, 26, .004), 'mate', pon(b + .14, Y[3] + .075, z, 0, PI / 2)); mete(cilindro(.058, .003, 24, .001), 'oscuro', pon(b + .14, Y[3] + .075, z + .025, 0, PI / 2));
    vaso(pon(c + .18, Y[3], z), .062, .15, 'blanco', 'ancho'); espiga(c + .18, Y[3] + .12, Y[3] + .15, z, 3, .15, 2, .5); mete(caja(.05, .2, .15, .003), 'libro', pon(c + .36, Y[2], z)); mete(caja(.045, .22, .15, .003), 'blanco', pon(c + .31, Y[2], z));
    for (var i = 0; i < 6; i++) mete(caja(.05, .045, .17, .002), i % 2 ? 'negro' : 'blanco', pon(c - .02 + i * .05, Y[1], z)); mete(caja(.075, .085, .075, .008), 'negro', pon(c + .06, Y[1] + .045, z)); [-1, 0, 1].forEach(function (q) { mete(tubo([[c + .06, Y[1] + .12, z], [c + .06 + q * .035, Y[1] + .33, z + q * .02]], .0022, 2, 4), 'negro'); });
  })();

  /* puerta 116, Rio: cristal esmerilado con la luz de la calle detrás */
  (function () {
    var M = pon(XL, 0, DR.z, PI / 2), w = DR.w, en = function (x, y, z) { return por(M, pon(x, y, z)); };
    [-1, 1].forEach(function (s) { mete(caja(.06, DR.h, .14, .004, .2), 'aluminio', en(s * (w / 2 - .03), 0, -.05)); mete(caja(.085, 2.24, .045, .004, .2), 'aluminio', en(s * (w / 2 - .105), .01, .0)); });
    [[0, .03], [2.26, .07], [DR.h - .06, .06]].forEach(function (y) { mete(caja(w - .12, y[1], .14, .004, .2), 'aluminio', en(0, y[0], -.05)); }); [[.03, .17], [2.15, .1]].forEach(function (y) { mete(caja(w - .29, y[1], .045, .004, .2), 'aluminio', en(0, y[0], .0)); });
    mete(new T.PlaneGeometry(w - .29, 1.97), 'esmerilado', en(0, 1.175, .002), { fuerza: 60 }); mete(new T.PlaneGeometry(w - .12, .64), 'esmerilado', en(0, 2.65, -.05), { fuerza: 78 });
    mete(new T.PlaneGeometry(.36, .18), 'negro', en(0, 1.98, .006), { capa: 'rotulo:numero', uv: true }); mete(new T.PlaneGeometry(.1, .4), 'laton', por(M, pon(-w / 2 - .14, 2.12, .006)), { capa: 'rotulo:rio', uv: true });
    mete(caja(.035, .2, .02, .006), 'negro', en(-w / 2 + .105, .98, .03)); mete(tubo([[-w / 2 + .105, 1.08, .06], [-w / 2 + .23, 1.08, .06]], .009, 3, 8), 'aluminio', M);
    luz({ tipo: 'rect', c: [XL + .03, 1.55, DR.z], u: [0, 0, .4], v: [0, 1.35, 0], n: [1, 0, 0], l: [2.3, 2.55, 2.8] });
  })();

  /* Rincón del café: puf, carrito y barra */
  (function () {
    var M = pon(XR, 0, 2.78, -PI / 2), W = 1.72, en = function (x, y, z, ry, rx) { return por(M, pon(x, y, z, ry, rx)); }, i;
    mete(caja(W, .79, .54, .003), 'gris', en(0, .1, .28)); mete(caja(W - .04, .1, .48, .003), 'negro', en(0, 0, .25)); for (i = 0; i < 4; i++) mete(caja(W / 4 - .006, .785, .02, .003, .13), 'gris', en(-W / 2 + W / 4 * (i + .5), .1, .56));
    mete(caja(W + .02, .04, .6, .004), 'cuarzo', en(0, .89, .3)); mete(caja(W + .02, .11, .02, .003), 'cuarzo', en(0, .93, .011));
    mete(caja(.24, .31, .34, .012), 'oscuro', en(-.42, .93, .27)); mete(caja(.17, .06, .1, .008), 'negro', en(-.42, 1.08, .45)); mete(caja(.2, .02, .14, .004), 'negro', en(-.42, .93, .48)); mete(cilindro(.06, .14, 22), 'mate', en(-.68, .93, .25)); mete(cilindro(.062, .02, 22), 'oscuro', en(-.68, 1.07, .25));
    mete(cilindro(.1, .1, 28), 'oscuro', en(.02, .93, .24)); mete(cilindro(.098, .4, 30), 'cristal', en(.02, 1.03, .24)); mete(cilindro(.104, .05, 28), 'aluminio', en(.02, 1.43, .24)); mete(caja(.03, .03, .06, .004), 'negro', en(.02, .99, .36));
    mete(caja(.46, .01, .34, .004), 'negro', en(.52, .925, .32)); mete(tubo([[.52, .93, .09], [.52, 1.2, .09], [.52, 1.27, .13], [.52, 1.26, .2], [.52, 1.2, .23]], .013, 16, 8), 'laton', M); mete(tubo([[.52, 1.02, .09], [.6, 1.05, .11]], .007, 2, 6), 'laton', M);
    /* carrito */
    var q = por(M, pon(-1.08, 0, .24)); [[-.16, -.15], [.16, -.15], [-.16, .15], [.16, .15]].forEach(function (p) { mete(cilindro(.008, .82, 8), 'laton', por(q, pon(p[0], .02, p[1]))); }); [.12, .42, .74].forEach(function (y) { mete(caja(.34, .016, .32, .004), 'roble', por(q, pon(0, y, 0))); }); vaso(por(q, pon(-.05, .756, 0)), .055, .14, 'cuarzo'); mete(caja(.15, .15, .15, .02), 'blanco', por(q, pon(.02, .136, 0))); mete(caja(.2, .03, .15, .003), 'libro', por(q, pon(0, .436, 0)));
    /* puf */
    mete(pildora(1.02, .46, .3, .07), 'terciopelo', en(-1.9, .15, .36)); mete(torno([[0, 0], [.5, 0], [.51, .02], [.5, .045], [.4, .06], [0, .065]], 40).scale(1, 1, .46), 'terciopelo', en(-1.9, .44, .36)); [[-.36, -.12], [.36, -.12], [-.36, .12], [.36, .12]].forEach(function (p) { mete(cilindro(.013, .16, 10), 'laton', en(-1.9 + p[0], 0, .36 + p[1])); });
    vaso(en(-2.55, 0, .2), .055, .2, 'cristal', 'botella'); [-1, 0, 1].forEach(function (k) { mete(tubo([[-2.55, .2, .2], [-2.55 + k * .04, .5, .2]], .003, 2, 4), 'negro', M); });
    [-2.25, -1.85, -1.45].forEach(function (x, k) { var y = 2.02 + k * .07; mete(cilindro(.055, .02, 20, .004), 'laton', en(x, H - .021, .42)); mete(tubo([[x, y + .28, .42], [x, H - .02, .42]], .003, 2, 5), 'negro', M); mete(cilindro(.02, .22, 14), 'laton', en(x, y + .06, .42)); mete(bola(.062, 20), 'calida', en(x, y, .42), { fuerza: 120 }); luz({ tipo: 'bola', c: [XR - .42, y, 2.78 + x], r: .062, l: [16, 13, 9] }); });
  })();
  puertaLisa(pon(2.2, 0, ZN, PI), .92);

  /* ---------- Pasillo ---------- */
  con({ zona: 'pasillo' }, function () { piso(C.x0, C.x1, ZP, 0, 0, 'suelo', 36); }); cielo(C.x0, C.x1, ZP, 0, H, 'techo', 20);
  function puertas(lado) { return CUARTOS.filter(function (c) { return c.lado === lado; }); }
  muro('+x', C.x0, ZP, 0, H, 'estuco', 32, { huecos: puertas(-1).map(function (c) { return hueco(-c.puerta - PW / 2, 0, PW, PH); }) });
  muro('-x', C.x1, ZP, 0, H, 'estuco', 32, { huecos: puertas(1).map(function (c) { return hueco(c.puerta - PW / 2 - ZP, 0, PW, PH); }) });
  muro('+z', ZP, C.x0, C.x1, H, 'estuco', 36); puertaLisa(pon(.2, 0, ZP), .92);
  [-.9, -2.7, -4.5, -6.3, -8.1, -9.05].forEach(function (z) { ojo(0, H, z, 235); });
  [1.72, 1.8].forEach(function (y) { mete(caja(.012, .05, .16, .002), 'laton', pon(C.x0 + .006, y, -.3)); });

  CUARTOS.forEach(function (c, i) { // hoja corredera de aluminio colgada de un carril
    var s = c.lado, X = s * C.x1, z = c.puerta, xi = X - s * .05, g = c.n === '110' ? 'puerta' : 'fijo';
    [[z - PW / 2 + .015], [z + PW / 2 - .015]].forEach(function (q) { mete(caja(.15, PH, .035, .003, .3), 'aluminio', pon(X + s * .06, 0, q[0])); }); mete(caja(.15, .035, PW, .003, .3), 'aluminio', pon(X + s * .06, PH - .035, z)); mete(caja(.08, .13, 2.3, .005, .3), 'aluminio', pon(xi, PH + .03, z - .58));
    if (g === 'puerta') pivotes.puerta = [xi, 0, z];
    con({ g: g }, function () {
      var W = 1.13, h = 2.32;
      [-1, 1].forEach(function (q) { mete(caja(.04, h, .075, .004, .25), 'aluminio', pon(xi, .015, z + q * (W / 2 - .037))); }); [.015, h - .075].forEach(function (y) { mete(caja(.04, .09, W - .13, .004, .25), 'aluminio', pon(xi, y, z)); });
      mete(new T.PlaneGeometry(W - .13, h - .1, 2, 5), 'blanco', pon(xi, h / 2, z, -s * PI / 2), { capa: 'rotulo:puerta' + i, uv: true });
      [-1, 1].forEach(function (q) { mete(tubo([[xi + q * .03, .92, z + .45], [xi + q * .07, .95, z + .45], [xi + q * .07, 1.33, z + .45], [xi + q * .03, 1.36, z + .45]], .011, 22, 8), 'aluminio'); });
    });
  });

  /* ---------- Suites ---------- */
  function bajo(M, w, op) { // mueble bajo; la espalda en z=0 y mira a +z
    op = op || {}; var n = Math.max(2, Math.round(w / .55)), i, f = (w - .02) / n;
    mete(caja(w, .76, .5, .004), (op.mat || 'mate'), por(M, pon(0, .1, .26))); mete(caja(w - .04, .1, .43, .003), 'oscuro', por(M, pon(0, 0, .23)));
    for (i = 0; i < n; i++) { var x = -w / 2 + .01 + f * (i + .5); if (i % 2) [0, 1, 2].forEach(function (k) { mete(caja(f - .006, .245, .018, .003, .15), (op.mat || 'mate'), por(M, pon(x, .105 + k * .25, .518))); }); else mete(caja(f - .006, .745, .018, .003, .15), (op.mat || 'mate'), por(M, pon(x, .105, .518))); }
    mete(caja(w + .01, .035, .54, .004), 'cuarzo', por(M, pon(0, .86, .27)));
    if (op.lavabo !== undefined) { mete(caja(.42, .012, .32, .02), 'aluminio', por(M, pon(op.lavabo, .888, .28))); mete(tubo([[op.lavabo, .89, .08], [op.lavabo, 1.12, .08], [op.lavabo, 1.19, .12], [op.lavabo, 1.18, .19], [op.lavabo, 1.13, .21]], .011, basto > 1 ? 10 : 34, 10), op.grifo || 'negro', M); }
  }
  function alto(M, w, y, h, d, mats) { mete(caja(w, h, d, .004), 'mate', por(M, pon(0, y, d / 2 + .005))); var n = Math.max(1, Math.round(w / .55)), i, f = w / n; for (i = 0; i < n; i++) mete(caja(f - .006, h - .006, .018, .003, .15), mats[i % mats.length], por(M, pon(-w / 2 + f * (i + .5), y + .003, d + .012))); }
  function marcoEspejo(M, s) {
    mete(lamina(s, .012, 0), 'espejo', por(M, pon(0, 0, .006))); var q = s.getSpacedPoints(110).map(function (p) { return new V3(p.x, p.y, .016); }); q.pop();
    var c = new T.CatmullRomCurve3(q, true, 'catmullrom', .5), g = new T.TubeGeometry(c, 110, .012, 7, true); mete(g, 'laton', M);
  }
  function espejoLargo(M, w, h) { var r = w / 2, s = new T.Shape(); s.moveTo(-r, .02); s.lineTo(-r, h - r); s.absarc(0, h - r, r, PI, 0, true); s.lineTo(r, .02); s.lineTo(-r, .02); marcoEspejo(M, s); }
  function camilla(M) { // cabecera hacia -z, pies hacia +z
    mete(caja(.5, .5, 1.1, .02), 'mate', M); mete(caja(.68, .08, 1.82, .02), 'mate', por(M, pon(0, .5, 0))); mete(caja(.72, .12, 1.86, .045, .08), 'sabana', por(M, pon(0, .57, 0)));
    mete(caja(.8, .36, 1.2, .045, .06), 'manta', por(M, pon(0, .37, .36))); mete(caja(.76, .09, .22, .04, .06), 'sabana', por(M, pon(0, .675, -.2))); mete(caja(.46, .1, .3, .045, .05), 'sabana', por(M, pon(0, .69, -.7)));
  }
  function taburete(x, z) { mete(cilindro(.2, .02, 30), 'aluminio', pon(x, 0, z)); mete(cilindro(.025, .42, 12), 'aluminio', pon(x, .02, z)); mete(torno([[0, 0], [.15, 0], [.18, .03], [.18, .06], [.15, .09], [0, .095]], 30), 'mate', pon(x, .43, z)); }
  function placa(x, z, y, w, l) { mete(new T.PlaneGeometry(w, w), 'blanca', pon(x, y - .008, z, 0, PI / 2), { fuerza: 150 }); luz({ tipo: 'rect', c: [x, y - .02, z], u: [w / 2 - .01, 0, 0], v: [0, 0, w / 2 - .01], n: [0, -1, 0], l: [l, l * .965, l * .9] }); }
  function cascaron(x0, x1, z0, z1, h, d, hu) { // suelo, techo y cuatro paredes; hu: huecos por lado
    piso(x0, x1, z0, z1, 0, 'suelo', d); cielo(x0, x1, z0, z1, h, 'placas', d > 30 ? 26 : 10);
    muro('+z', z0, x0, x1, h, 'muroSuite', d); if (!hu.abierto) muro('-z', z1, x0, x1, h, 'muroSuite', d);
    muro('+x', x0, z0, z1, h, 'muroSuite', d, hu.x0 !== undefined ? { huecos: [hueco(z1 - hu.x0 - PW / 2, 0, PW, PH)] } : null);
    muro('-x', x1, z0, z1, h, 'muroSuite', d, hu.x1 !== undefined ? { huecos: [hueco(hu.x1 - PW / 2 - z0, 0, PW, PH)] } : null);
  }
  function sillaCorte(M, mat) { // sillón de corte cuadrado sobre base cromada; mira a +z
    mete(torno([[0, 0], [.27, 0], [.29, .008], [.285, .02], [.05, .045], [0, .045]], 44), 'cromo', M); mete(cilindro(.042, .3, 18), 'cromo', por(M, pon(0, .03, 0)));
    mete(caja(.54, .19, .52, .035, .08), mat, por(M, pon(0, .33, .02))); mete(caja(.5, .06, .46, .028, .07), mat, por(M, pon(0, .5, .03)));
    [-1, 1].forEach(function (s) { mete(caja(.1, .4, .56, .035, .08), mat, por(M, pon(s * .3, .33, .0))); }); mete(caja(.7, .5, .12, .045, .08), mat, por(M, pon(0, .36, -.29, 0, -.1)));
    mete(tubo([[-.15, .3, .24], [-.15, .2, .4], [-.15, .14, .47], [.15, .14, .47], [.15, .2, .4], [.15, .3, .24]], .01, 26, 7), 'cromo', M);
  }
  function lavacabezas(M, mat) { // mira a +z, pila detrás
    mete(caja(.62, .24, .66, .05, .08), mat, por(M, pon(0, .22, .1))); mete(caja(.54, .1, .56, .045, .07), mat, por(M, pon(0, .42, .14))); mete(caja(.6, .5, .15, .06, .08), mat, por(M, pon(0, .38, -.24, 0, -.2)));
    [-1, 1].forEach(function (s) { mete(caja(.13, .42, .78, .05, .08), mat, por(M, pon(s * .36, .2, .06))); mete(tubo([[s * .34, .22, .36], [s * .37, .012, .43]], .016, 3, 8), 'cromo', M); mete(cilindro(.032, .014, 14, .004), 'cromo', por(M, pon(s * .37, 0, .43))); });
    mete(caja(.5, .74, .36, .03, .1), mat, por(M, pon(0, 0, -.62))); var c = torno([[0, 0], [.12, 0], [.22, .06], [.27, .15], [.275, .2], [.262, .2], [.24, .14], [.17, .07], [0, .045]], 38); c.scale(1.05, .95, 1.15); mete(c, 'blanco', por(M, pon(0, .74, -.52, 0, .12)));
    mete(tubo([[.1, .92, -.76], [.1, 1.06, -.76], [.1, 1.1, -.7], [.1, 1.07, -.63]], .011, 10, 8), 'cromo', M);
  }
  function maceta(M, r, h, n, mat) { mete(torno([[0, 0], [r * .8, 0], [r, .01], [r, h], [r * .88, h], [r * .85, h * .85], [0, h * .85]], 22), mat || 'mate', M); var p = new V3().setFromMatrixPosition(M); mata(p.x, p.y + h * .85, p.z, r * 1.1, r * 2.6, n || 60); }

  CUARTOS.forEach(function (c, i) {
    var s = c.lado, z = (c.z0 + c.z1) / 2, X = s < 0 ? XS : XR; if (c.n === '110') return;
    cascaron(s < 0 ? XS : A, s < 0 ? -A : XR, c.z0, c.z1, HS, 18, s < 0 ? { x1: c.puerta } : { x0: c.puerta }); basto = 2.6;
    bajo(pon(X, 0, z, -s * PI / 2), 1.7, { lavabo: -.4, mat: 'gris' }); alto(pon(X, 0, z, -s * PI / 2), 1.7, 1.5, .68, .33, ['gris']);
    var x = s * 2.75; if (i === 0) { camilla(pon(x - .2, 0, c.z0 + .85, PI / 2)); taburete(x - .9, c.z0 + 1.7); } else if (i === 3 || i === 5) { sillaCorte(pon(x, 0, c.z0 + 1.0, PI), i === 3 ? 'crema' : 'taupeCuero'); espejoLargo(pon(x, .12, c.z0, 0), .75, 1.9); } else { butaca(x, c.z0 + 1.1, s * .7); mete(cilindro(.24, .5, 26), 'roble', pon(x + .7, 0, c.z0 + .7)); }
    [s * 1.95, s * 3.35].forEach(function (q) { placa(q, z, HS, .58, 9.5); }); basto = 1;
  });

  (function () { // 116, Rio: rodea la pared curva
    var r = R - .12, x0 = XF + .0, B = [[x0, 0], [x0, ZB - .12], [CC[0], ZB - .12]].concat(vuelta(r, 20).reverse(), [[CC[0] + r, ZN + .12], [XL - .12, ZN + .12], [XL - .12, 0]]);
    cara([x0, 0, ZB], [1, 0, 0], [0, 0, -1], CX - x0, ZB, 'suelo', 18, { forma: planta(B, x0, ZB, -1) });
    muro('+x', x0, 0, ZB - .12, H, 'muroSuite', 16); muro('+z', 0, x0, XL - .12, H, 'muroSuite', 16); muro('-x', XL - .12, 0, ZN + .12, H, 'muroSuite', 16, { huecos: [hueco(DR.z - DR.w / 2, 0, DR.w, DR.h)] }); muro('+z', ZN + .12, XL - .12, CC[0] + r, H, 'muroSuite', 16); muroCurvo(r, ZN + .12, -1, 'muroSuite', H, .3);
    basto = 2.6; bajo(pon(x0, 0, 2.0, PI / 2), 2.1, { lavabo: .3, mat: 'gris' }); camilla(pon(-6.5, 0, 4.9, -PI / 2 - .25)); taburete(-7.2, 5.6); butaca(-7.0, .9, .4); mete(cilindro(.24, .5, 26), 'roble', pon(-7.55, 0, .5));
    cara([x0, H, 0], [1, 0, 0], [0, 0, 1], CX - x0, ZB, 'placas', 10, { forma: planta(B, x0, 0, 1) }); [[-6.9, 1.5], [-6.9, 3.4], [-6.7, 5.2]].forEach(function (p) { placa(p[0], p[1], H, .58, 15); }); basto = 1;
  })();
  (function () { // cocina y comedor del equipo
    var x0 = NX + .12, z0 = ZN + .12, z1 = ZF; cascaron(x0, XR, z0, z1, H, 18, { abierto: true }); basto = 2.6;
    var tx = 1.7, tz = 6.35; mete(caja(1.9, .05, .92, .008), 'mate', pon(tx, .7, tz)); [[-.85, -.36], [.85, -.36], [-.85, .36], [.85, .36]].forEach(function (p) { mete(caja(.07, .7, .07, .004), 'mate', pon(tx + p[0], 0, tz + p[1])); });
    [-.6, 0, .6].forEach(function (d) { [-1, 1].forEach(function (s) { var M = pon(tx + d, 0, tz + s * .72, s > 0 ? PI : 0); mete(caja(.42, .05, .4, .02, .1), 'blanco', por(M, pon(0, .43, 0))); mete(caja(.42, .38, .04, .018, .1), 'blanco', por(M, pon(0, .46, -.2, 0, -.14))); [[-.16, -.15], [.16, -.15], [-.16, .15], [.16, .15]].forEach(function (p) { mete(cilindro(.014, .43, 8), 'roble', por(M, pon(p[0], 0, p[1]))); }); }); });
    [-.6, 0, .6].forEach(function (d) { mete(cilindro(.17, .006, 28, .002), 'libro', pon(tx + d, .751, tz + .2)); });
    mete(caja(.86, 1.8, .74, .02), 'aluminio', pon(XR - .4, 0, z0 + .5)); bajo(pon(XR, 0, 5.5, -PI / 2), 1.7, { lavabo: 0, mat: 'gris' }); mete(caja(1.1, .64, .05, .008), 'negro', pon(.4, 1.5, z0 + .03)); mete(torno([[0, 0], [.17, 0], [.2, .03], [.22, .38], [.2, .38], [0, .34]], 26), 'pata', pon(x0 + .45, 0, 7.75)); mata(x0 + .45, .34, 7.75, .3, .95, 160);
    [[.6, 5.2], [2.9, 5.2], [.6, 7.3], [2.9, 7.3]].forEach(function (p) { placa(p[0], p[1], H, .58, 15); }); basto = 1;
  })();

  /* Suite 110: la que se visita. Mezcla de lo que se ve en las fotos de varias suites */
  con({ zona: 'suite' }, function () {
    var x0 = S.x0, x1 = S.x1, z0 = S.z0, z1 = S.z1, h = S.h, zc = -5.12, F = pon(x0, 0, zc, PI / 2), en = function (x, y, z, ry, rx, rz) { return por(F, pon(x, y, z, ry, rx, rz)); }, i, j, g = .61, cel = function (n) { return (n + .5) * g; };
    piso(x0, x1, z0, z1, 0, 'suelo', 52); cielo(x0, x1, z0, z1, h, 'placas', 26); muro('+z', z0, x0, x1, h, 'muroSuite', 52); muro('-z', z1, x0, x1, h, 'muroSuite', 52); muro('+x', x0, z0, z1, h, 'muroFondo', 52); muro('-x', x1, z0, z1, h, 'muroSuite', 40, { huecos: [hueco(-4.35 - PW / 2 - z0, 0, PW, PH)] });
    placa(cel(-7), cel(-9), h, .59, 10.5); placa(cel(-4), cel(-9), h, .59, 10.5);
    mete(new T.PlaneGeometry(.58, .58), 'rejilla', pon(cel(-6), h - .006, cel(-9), 0, PI / 2)); [.56, .42, .28, .14].forEach(function (w, k) { mete(caja(w, .02 + k * .012, w, .008, .2), 'mate', pon(cel(-5), h - .022 - k * .012, cel(-7))); });

    /* arco con luz detrás */
    var AR = .68, AT = 2.32; cara([x0 + .035, 0, zc + AR], [0, 0, -1], [0, 1, 0], 2 * AR, AT, 'muroFondo', 60, { forma: arco(0, 0, 2 * AR, AT, T.Shape) });
    (function () {
      var yc = AT - AR, q = [], n = 14, r = AR + .006, seg = function (lx, ly, nx, ny, m) { luz({ tipo: 'rect', c: [x0 + .02, ly, zc - lx], u: [0, nx * m, ny * m], v: [.011, 0, 0], n: [0, ny, -nx], l: [46, 44, 39] }); };
      q.push([-r, .0]); q.push([-r, yc * .5]); for (i = 0; i <= 24; i++) { var a = PI - PI * i / 24; q.push([Math.cos(a) * r, yc + Math.sin(a) * r]); } q.push([r, yc * .5]); q.push([r, 0]);
      for (i = 0; i < q.length - 1; i++) { var a0 = q[i], b0 = q[i + 1], l = Math.hypot(b0[0] - a0[0], b0[1] - a0[1]); mete(caja(l + .004, .014, .03, .001, .3), 'blanca', por(F, pon((a0[0] + b0[0]) / 2, (a0[1] + b0[1]) / 2 - .007, .018, 0, 0, 0)).multiply(new T.Matrix4().makeTranslation(0, .007, 0)).multiply(new T.Matrix4().makeRotationZ(Math.atan2(b0[1] - a0[1], b0[0] - a0[0]))).multiply(new T.Matrix4().makeTranslation(0, -.007, 0)), { fuerza: 170 }); }
      [-1, 1].forEach(function (s) { seg(s * (r + .012), yc / 2, s, 0, yc / 2); }); for (i = 0; i < n; i++) { var c = PI * (i + .5) / n; seg(Math.cos(c) * (r + .012), yc + Math.sin(c) * (r + .012), Math.cos(c), Math.sin(c), PI * r / n / 2); }
    })();
    mete(new T.PlaneGeometry(1.0, .25, 8, 2), 'muroFondo', en(0, 1.93, .043), { capa: 'rotulo:nombre', uv: true });

    /* baldas de madera con escuadra negra, a los lados */
    function balda(x, y, w) { mete(caja(w, .026, .17, .003, .09), 'roble', en(x, y, .088)); [-1, 1].forEach(function (s) { mete(caja(.014, .07, .012, .002), 'negro', en(x + s * w * .32, y - .07, .008)); mete(caja(.014, .01, .14, .002), 'negro', en(x + s * w * .32, y - .01, .075)); }); }
    balda(-1.18, 1.72, .5); balda(-1.38, 1.4, .46); balda(-1.05, 1.1, .5); balda(1.02, 1.74, .46); balda(1.12, 1.42, .42);
    maceta(en(-1.28, 1.746, .09), .055, .085, 90); [0, 1].forEach(function (k) { mete(cilindro(.028, .13, 16), 'mate', en(-1.12 + k * .08, 1.746, .08)); mete(cilindro(.011, .035, 10, .002), 'mate', en(-1.12 + k * .08, 1.876, .08)); });
    [0, 1, 2].forEach(function (k) { mete(caja(.07, .19, .055, .014), k === 2 ? 'azulado' : 'mate', en(-1.52 + k * .1, 1.426, .08)); mete(cilindro(.014, .03, 10, .002), 'mate', en(-1.52 + k * .1, 1.616, .08)); });
    mete(caja(.065, .15, .05, .01), 'negro', en(-1.2, 1.126, .08)); [0, 1].forEach(function (k) { mete(cilindro(.017, .075, 12), 'negro', en(-1.1 + k * .055, 1.126, .09)); }); mete(torno([[0, 0], [.06, 0], [.085, .03], [.09, .06], [.08, .06], [.05, .02], [0, .02]], 24), 'corteza', en(-.92, 1.126, .09));
    vaso(en(.9, 1.766, .09), .05, .15, 'mate'); mete(cilindro(.032, .16, 16), 'ambar', en(1.02, 1.766, .08)); mete(cilindro(.013, .05, 10, .002), 'negro', en(1.02, 1.926, .08)); mete(cilindro(.036, .075, 18), 'mate', en(1.13, 1.766, .09)); maceta(en(1.2, 1.446, .09), .06, .08, 110, 'laton'); mete(cilindro(.04, .09, 18), 'mate', en(1.04, 1.446, .09)); mete(cilindro(.041, .016, 18), 'negro', en(1.04, 1.536, .09));

    /* mueble con lavabo y muebles altos: lo que trae cada suite */
    var E = pon(-2.62, 0, z1, PI), e = function (x, y, z, ry) { return por(E, pon(x, y, z, ry)); };
    bajo(E, 1.86, { lavabo: -.4, mat: 'gris', grifo: 'laton' }); alto(E, 1.86, 1.48, .72, .32, ['gris']); mete(caja(1.74, .012, .02, .002, .25), 'blanca', e(0, 1.466, .06), { fuerza: 150 }); luz({ tipo: 'rect', c: [-2.62, 1.46, z1 - .07], u: [.86, 0, 0], v: [0, 0, .014], n: [0, -1, 0], l: [40, 38, 33] });
    vaso(e(.78, .895, .2), .06, .2, 'blanco', 'ancho'); espiga(-2.62 - .78, 1.05, 1.09, z1 - .2, 4, .24, 1, .6); mete(caja(.24, .03, .17, .003), 'libro', e(.42, .895, .3, .2)); mete(caja(.21, .028, .15, .003), 'negro', e(.42, .925, .3, .05)); [0, 1, 2].forEach(function (k) { mete(cilindro(.026, .14 - k * .025, 16), ['ambar', 'mate', 'cristal'][k], e(.1 + k * .075, .895, .12)); });

    /* Cabello */
    con({ conf: 1 }, function () {
      pivotes.silla = [-3.0, 0, z0 + 1.12]; con({ g: 'silla' }, function () { sillaCorte(pon(-3.0, 0, z0 + 1.12, PI), 'taupeCuero'); });
      espejoLargo(pon(-3.0, .1, z0 + .012), .86, 2.05); lavacabezas(pon(-4.62, 0, z1 - 1.0, PI), 'taupeCuero');
      [1.42, 1.02].forEach(function (y, f) { mete(caja(.92, .026, .17, .003, .09), 'roble', en(0, y, .13)); if (f) { [0, 1].forEach(function (k) { for (j = 0; j < 4; j++) mete(caja(.27, .034, .14, .013), j % 2 ? 'manta' : 'sabana', en(-.24 + k * .32, y + .026 + j * .036, .13)); }); maceta(en(.36, y + .026, .13), .05, .08, 80); } else for (j = 0; j < 9; j++) mete(cilindro(.025 + (j % 3) * .004, .12 + (j % 4) * .025, 16), ['mate', 'ambar', 'taupeCuero', 'negro', 'cristal'][j % 5], en(-.37 + j * .092, y + .026, .12)); });
      /* carro de herramientas y mesita */
      var K = pon(-3.98, 0, z0 + .42); mete(caja(.4, .025, .3, .006), 'negro', por(K, pon(0, .82, 0))); mete(cilindro(.015, .8, 10), 'cromo', por(K, pon(0, .03, 0))); [0, 1].forEach(function (k) { mete(caja(.42, .025, .04, .006), 'negro', por(K, pon(0, .02, 0, k * PI / 2 + PI / 4))); }); mete(caja(.24, .03, .05, .01), 'negro', por(K, pon(-.04, .845, .05, .3))); mete(cilindro(.035, .16, 14), 'mate', por(K, pon(.13, .845, -.05)));
      mete(cilindro(.25, .022, 36, .006), 'mate', pon(-1.62, .5, z0 + .42)); [0, 1, 2].forEach(function (k) { var a = k * 2.0944 + .5; mete(tubo([[-1.62 + Math.cos(a) * .1, .5, z0 + .42 + Math.sin(a) * .1], [-1.62 + Math.cos(a) * .22, 0, z0 + .42 + Math.sin(a) * .22]], .009, 2, 7), 'laton'); }); maceta(pon(-1.62, .522, z0 + .42), .06, .1, 90);
    });
    /* Uñas */
    con({ conf: 2 }, function () {
      var X = -3.72, Z = zc - .1;
      mete(cilindro(.82, .012, 64, .004), 'yute', pon(-3.4, .001, -5.2));
      mete(caja(.5, .04, 1.22, .008, .08), 'roble', pon(X, .72, Z)); [-1, 1].forEach(function (s) { mete(caja(.46, .72, .02, .003, .12), 'cristal', pon(X, 0, Z + s * .56)); });
      mete(caja(.24, .035, .34, .014, .07), 'rizo', pon(X + .06, .76, Z + .1)); mete(caja(.2, .12, .15, .01), 'mate', pon(X - .1, .76, Z + .45)); for (i = 0; i < 6; i++) frasco(X + .1 - (i % 2) * .05, .76, Z + .36 + i * .035, i);
      var aL = [], k; for (k = 0; k <= 20; k++) { var a = PI * k / 20; aL.push([X - .1, .765 + Math.sin(a) * .42, Z - .02 + Math.cos(a) * .34]); } mete(tubo(aL, .016, 40, 9), 'mate'); mete(tubo(aL.map(function (q) { return [q[0], .765 + (q[1] - .765) * .955 - .002, Z - .02 + (q[2] - Z + .02) * .955]; }), .009, 40, 7), 'fria', null, { fuerza: 190 }); luz({ tipo: 'rect', c: [X - .1, 1.15, Z - .02], u: [0, 0, .17], v: [.013, 0, 0], n: [0, -1, 0], l: [58, 59, 58] });
      /* silla blanca de la clienta */
      (function () { var M = pon(X + .82, 0, Z + .02, -PI / 2 - .12), q = PI / 180; mete(torno([[0, 0], [.18, 0], [.24, .015], [.27, .05], [.27, .09], [.23, .125], [0, .135]], 36), 'rizo', por(M, pon(0, .41, 0))); mete(barrido(perfil(.1, .11, .048, .06), .29, -205 * q, 25 * q, 34, .09), 'rizo', por(M, pon(0, .7, 0))); [[-155, 1], [-25, 1], [40, 0], [140, 0]].forEach(function (p) { mete(cilindro(.012, p[1] ? .74 : .43, 10), 'negro', por(M, pon(Math.cos(p[0] * q) * .27, 0, Math.sin(p[0] * q) * .27))); }); })();
      taburete(X - .72, Z);
      /* esmaltes en el arco */
      [1.62, 1.38, 1.14].forEach(function (y, f) { mete(caja(.86, .012, .07, .002), 'cristal', en(0, y, .08)); for (j = 0; j < 15; j++) frasco2(en(-.385 + j * .055, y + .012, .08), j * 3 + f * 4); });
      mete(caja(.9, .026, .15, .003, .09), 'roble', en(0, .86, .12)); vaso(en(-.32, .886, .12), .045, .13, 'mate', 'botella'); vaso(en(.02, .886, .12), .05, .09, 'mate'); vaso(en(.3, .886, .12), .036, .11, 'mate', 'alto'); (function () { var p = new V3().setFromMatrixPosition(en(-.32, 1.0, .12)); espiga(p.x, p.y, p.y + .02, p.z, 4, .24, 0, .6); })();
      /* espejo acolchado de forma libre */
      (function () { var q = [[-.33, .1], [-.36, .7], [-.3, 1.25], [-.34, 1.75], [-.1, 1.98], [.2, 1.93], [.36, 1.6], [.29, 1.1], [.36, .55], [.27, .1], [0, .02]].map(function (p) { return new V3(p[0], p[1], 0); }), c = new T.CatmullRomCurve3(q, true, 'catmullrom', .5), M = pon(-2.45, .06, z0 + .06), s = new T.Shape(c.getPoints(70).map(function (p) { return new V2(p.x, p.y); })); mete(lamina(s, .012, 0), 'espejo', por(M, pon(0, 0, .0))); mete(new T.TubeGeometry(c, 110, .062, 11, true), 'crema', M); })();
      /* sillón y lámpara de pie */
      (function () { var M = pon(-4.72, 0, z1 - .62, PI - .75); mete(caja(.6, .26, .62, .06, .08), 'crema', por(M, pon(0, .16, .02))); mete(caja(.54, .13, .56, .055, .07), 'crema', por(M, pon(0, .38, .05))); mete(caja(.6, .66, .18, .075, .08), 'crema', por(M, pon(0, .4, -.27, 0, -.2))); [-1, 1].forEach(function (s) { mete(caja(.15, .5, .7, .065, .08), 'crema', por(M, pon(s * .36, .1, .0))); }); })();
    });
  });
  function frasco2(M, i) { mete(cilindro(.017, .045, 9, .004), ['e1', 'e2', 'e3', 'e4', 'e1', 'e5', 'e3', 'e6'][i % 8], M); mete(cilindro(.0085, .042, 7, .002), i % 4 ? 'laton' : 'negro', por(M, pon(0, .045, 0))); }
  function frasco(x, y, z, i) { frasco2(pon(x, y, z), i); }

  /* ---------- Corte y muros exteriores: lo que se ve desde arriba ---------- */
  var XI = XF - .15, XD = XR + .15, ZT = ZP - .15, XE = XS - .15, ZD = ZG + .06;
  pivotes.tapa = [0, H + .02, 0];
  con({ g: 'tapa' }, function () {
    var s = planta([[XI, ZD], [XD, ZD], [XD, ZT], [XE, ZT], [XE, -.12], [XI, -.12]], 0, 0, -1), hu = function (p) { s.holes.push(new T.Path(planta(p, 0, 0, -1).getPoints())); }, rec = function (x0, x1, z0, z1) { hu([[x0, z0], [x1, z0], [x1, z1], [x0, z1]]); };
    hu([[XF, ZF + .04], [NX, ZF + .04], [NX, ZN], [XR, ZN], [XR, 0], [C.x1, 0], [C.x1, ZP], [C.x0, ZP], [C.x0, 0], [PA.x1, 0], [PA.x1, PA.z], [PA.x0, PA.z], [PA.x0, 0], [XL, 0], [XL, ZN], [CX, ZN]].concat(vuelta(R, 26), [[XF, ZB]]));
    hu([[XF, 0], [XF, ZB - .12], [CC[0], ZB - .12]].concat(vuelta(R - .12, 20).reverse(), [[CC[0] + R - .12, ZN + .12], [XL - .12, ZN + .12], [XL - .12, 0]]));
    rec(NX + .12, XR, ZN + .12, ZF + .04); CUARTOS.forEach(function (c) { if (c.lado < 0) rec(XS, -A, c.z0, c.z1); else rec(A, XR, c.z0, c.z1); });
    var g = new T.ShapeGeometry(s), m = new T.Matrix4().makeBasis(new V3(1, 0, 0), new V3(0, 0, -1), new V3(0, 1, 0)); m.setPosition(0, H + .02, 0); mete(g, 'corte', m);
  });
  (function () {
    var E = { ext: true }, h = H + .02;
    muro('+x', XD, ZT, ZD, h, 'fachada', 9, E); muro('-z', ZT, XE, XD, h, 'fachada', 9, E); muro('-x', XE, ZT, -.12, h, 'fachada', 9, E); muro('-z', -.12, XI, XE, h, 'fachada', 9, E); muro('-x', XI, -.12, ZD, h, 'fachada', 9, E);
    mete(new T.PlaneGeometry(XD - XI, .06), 'corte', pon((XD + XI) / 2, -.03, ZD));
  })();
  var SALAS = CUARTOS.map(function (c) { return c.lado < 0 ? [XS - .1, -A + .06, c.z0 - .06, c.z1 + .06] : [A - .06, XR + .1, c.z0 - .06, c.z1 + .06]; }).concat([[NX + .06, XR + .1, ZN + .06, ZF + .02]]);

  /* ---------- Salida ---------- */
  var mallas = Array.from(cubos.values()).map(function (c) {
    return Object.assign(c, { pos: new Float32Array(c.pos), nor: new Float32Array(c.nor), col: new Uint8Array(c.col), pro: new Uint8Array(c.pro), uv: c.uv.length ? new Float32Array(c.uv) : null, idx: new Uint32Array(c.idx), n: c.pos.length / 3 });
  });
  /* Reparto del mapa de luz: primero la suite (se guarda dos veces, una por servicio) */
  var ANCHO = 1024, M = 2, y = 0, x = 0, fila = 0, altoSuite = 0;
  ['suite', 'casa'].forEach(function (z) {
    parches.filter(function (p) { return (p.zona === 'suite' ? 'suite' : 'casa') === z; }).sort(function (a, b) { return b.h * b.dens - a.h * a.dens; }).forEach(function (p) {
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
  return { mallas: mallas, parches: parches, luces: luces, pivotes: pivotes, mapa: mapa, patrones: P, cuartos: CUARTOS, salas: SALAS };
}
