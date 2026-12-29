/* Visor del recorrido: dibuja la Casa con la luz ya calculada y mueve la cámara. */
import * as T from '../three.module.min.js';
import { construir, MEDIDAS } from './casa.js';

const FONDO = new T.Color().setRGB(250 / 255, 247 / 255, 241 / 255); // sin convertir: la salida ya va en sRGB
const limita = (v, a, b) => Math.min(b, Math.max(a, v)), suave = (a, b, v) => { v = limita((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };

/* Los datos vienen de archivos sueltos o, en la versión de un solo archivo, de window.DATOS3D */
async function binario(n) { if (window.DATOS3D) { const b = atob(window.DATOS3D[n]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; } const r = await fetch(new URL(n, import.meta.url)); if (!r.ok) throw new Error(n + ' ' + r.status); return new Uint8Array(await r.arrayBuffer()); }
async function imagen(n) { const u = URL.createObjectURL(new Blob([await binario(n)], { type: 'image/jpeg' })); try { return await new Promise((ok, mal) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => mal(new Error(n)); i.src = u; }); } finally { setTimeout(() => URL.revokeObjectURL(u), 4000); } }

const VERT = `
attribute vec3 tinte; attribute vec4 pro;
#ifdef MAPA
attribute vec2 uvL; varying vec2 vL;
#else
attribute vec3 luzA; varying vec3 vLuz;
#ifdef SUITE
attribute vec3 luzB;
#endif
#endif
#ifdef CONUV
varying vec2 vUv;
#endif
uniform float uMezcla,uTiempo,uViento,uVer; uniform vec3 uPivote;
varying vec3 vP,vN,vR,vNr,vT; varying vec4 vPro;
vec3 abre(vec3 v){v=min(v*v,.985);return v/(1.-v);}
void main(){
  vec3 p=position; vR=position+uPivote; vNr=normal; vPro=pro*vec4(1.,1.,255.,2.55); vT=pow(tinte,vec3(2.2));
  #ifdef MAPA
  vL=uvL;
  #else
  #ifdef SUITE
  vLuz=mix(abre(luzA),abre(luzB),uMezcla);
  #else
  vLuz=abre(luzA);
  #endif
  #endif
  #ifdef CONUV
  vUv=uv;
  #endif
  #ifdef VIENTO
  float k=uViento*smoothstep(.9,3.,p.y)*(.35+length(p.xz));
  p.x+=sin(uTiempo*.9+p.y*1.7)*.022*k; p.z+=sin(uTiempo*.7+p.x*2.3)*.018*k;
  if(vPro.z>10.5&&vPro.z<11.5){p+=normal*sin(uTiempo*2.3+dot(vR,vec3(9.,7.,11.)))*.006*uViento;}
  #endif
  #ifdef TELA
  float k2=(1.-p.y/3.4)*uViento; p.z+=(sin(uTiempo*.55+p.x*1.3)*.03+sin(uTiempo*.9+p.x*3.1)*.012)*k2;
  #elif defined(APARECE)
  p*=mix(.94,1.,uVer);
  #endif
  vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; vN=mat3(modelMatrix)*normal;
  gl_Position=projectionMatrix*viewMatrix*w;
}`;

const FRAG = `
precision highp float;
#ifdef MAPA
varying vec2 vL; uniform sampler2D uLuzA;
#ifdef SUITE
uniform sampler2D uLuzB; uniform float uCorte;
#endif
#else
varying vec3 vLuz;
#endif
#ifdef CONUV
varying vec2 vUv;
#endif
#ifdef ROTULO
uniform sampler2D uDibujo;
#endif
uniform sampler2D uRuido; uniform samplerCube uEnv; uniform vec3 uCajaA,uCajaB,uCentro,uFondo;
uniform float uMezcla,uOla,uExpo,uCaptura,uReflejo,uVer,uAbierto,uHalo;
varying vec3 vP,vN,vR,vNr,vT; varying vec4 vPro;
vec3 abre(vec3 v){v=min(v*v,.985);return v/(1.-v);}
vec3 tono(vec3 c){ // curva de cine suave que respeta los cremas
  c*=uExpo; vec3 a=(c*(c*2.51+.03))/(c*(c*2.43+.59)+.14); float m=max(c.r,max(c.g,c.b)); vec3 n=c*(1.-exp(-m*1.25))/max(m,1e-4);
  return clamp(mix(n,a,.62),0.,1.);}
vec3 cuerpo(vec3 c){float l=max(dot(c,vec3(.3,.59,.11)),.001);return c*pow(l/.9,.16);} // da algo más de cuerpo a los tonos medios
float az(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  #ifdef APARECE
  if(uVer<.995&&az(floor(gl_FragCoord.xy))>uVer)discard;
  #endif
  float pat=floor(vPro.z+.5), rug=vPro.x, met=vPro.y; vec3 alb=vT, N=normalize(vN), V=normalize(cameraPosition-vP);
  #ifdef MAPA
  vec3 L=abre(texture2D(uLuzA,vL).rgb);
  #ifdef SUITE
  L=mix(L,abre(texture2D(uLuzB,vec2(vL.x,vL.y*uCorte)).rgb),uMezcla);
  #endif
  #else
  vec3 L=vLuz;
  #endif
  if(pat==9.){ // terreno: papel con la sombra de la Casa
    float s=dot(L,vec3(.33))/uAbierto, f=smoothstep(14.,7.,length((vR.xz-vec2(0.,-2.))*vec2(1.,.8)));
    gl_FragColor=vec4(uFondo*mix(vec3(1.),mix(vec3(.62,.585,.53),vec3(1.),min(1.,s)),f),1.); if(uCaptura>.5)gl_FragColor=vec4(1.5); return; }
  float d=distance(vP.xz,vec2(-.9,6.4)), on=smoothstep(0.,1.6,uOla-d); // ola de luz desde la entrada
  if(pat==8.){ gl_FragColor=vec4(tono(alb*mix(.62,1.05,on)),1.); return; }
  if(pat==7.){ vec3 e=alb*vPro.w*mix(.12,1.7,on); gl_FragColor=vec4(uCaptura>.5?e:pow(tono(e),vec3(1./2.2)),1.); return; }
  vec3 an=abs(vNr); vec2 q=an.y>.6?vR.xz:(an.x>an.z?vR.zy:vR.xy);
  vec4 r1=texture2D(uRuido,q*.23), r2=texture2D(uRuido,q*1.1+.37);
  if(pat==1.){ float m=(r1.r-.5)*.2+(r2.g-.5)*.08; float z=step(vR.y,.125)*step(an.y,.5); alb*=1.+m*(1.-z); alb=mix(alb,alb*1.05,z); float b=abs(vR.y-.127); alb*=1.-.4*smoothstep(.006,.0,b)*step(an.y,.5); }
  else if(pat==2.){ vec2 t=vec2(vR.x/1.2,vR.z/.6); vec2 g=abs(fract(t)-.5)*vec2(1.2,.6), w=fwidth(vR.xz)+1e-4; vec2 j=vec2(.6,.3)-g; float l=min(j.x/w.x,j.y/w.y); float a=.004/max(max(w.x,w.y),.004);
    alb*=1.-.6*a*(1.-smoothstep(.0,1.4,l-.004/max(w.x,.0005))); alb*=1.+(az(floor(t))-.5)*.05+(r1.r-.5)*.06+(r2.b-.5)*.03; rug+=(r2.g-.5)*.12; }
  else if(pat==15.){ float z=step(vR.y,.1)*step(an.y,.5); alb*=1.+(r2.g-.5)*.02; float b=abs(vR.y-.102); alb*=1.-.35*smoothstep(.006,.0,b)*step(an.y,.5); }
  else if(pat==3.){ vec2 h=an.y>.6?vR.xz:vec2(an.x>an.z?vR.z:vR.x,vR.y); float g=texture2D(uRuido,h*vec2(5.5,.42)).r, f=texture2D(uRuido,h*vec2(21.,.9)).g; alb*=.86+g*.3-smoothstep(.55,.9,f)*.13; }
  else if(pat==4.){ float f=texture2D(uRuido,q*7.).a, g=texture2D(uRuido,q*3.1).b; alb*=.84+f*.3; N=normalize(N+(vec3(f,g,f*g)-.4)*.22); }
  else if(pat==5.){ float x=(an.x>an.z?vR.z:vR.x)/.022, f=abs(sin(3.14159*x)), k=1.-smoothstep(.25,.9,fwidth(x)); alb*=mix(.9,.58+.5*sqrt(f),k); }
  else if(pat==14.){ vec2 t=vR.xz/.61, w=fwidth(t)+1e-4; vec2 g=.5-abs(fract(t)-.5); float l=min(g.x/max(w.x,.02),g.y/max(w.y,.02)); alb*=1.-.34*(1.-smoothstep(.0,1.,l))*min(1.,.02/max(max(w.x,w.y),.02)); alb*=1.+(r2.r-.5)*.05; }
  else if(pat==6.){ float v=smoothstep(.05,.0,abs(r1.g-.5+(r2.r-.5)*.3)); alb*=1.-v*.12+(r2.b-.5)*.08; }
  else if(pat==12.){ vec3 c=vR; float a=atan(c.z-2.75,c.x+3.15); float w=sin(c.y*190.)*sin(a*44.+floor(c.y*60.)*3.14); if(an.y>.8){float rr=length(fract(vR.xz)-.5);w=sin(length(vR.xz-vec2(0.))*0.+rr*150.);} alb*=.82+.28*w; }
  #ifdef TELA
  { float pl=1.-abs(dot(N,V)), dia=.86-.46*pl*pl+.05*(r1.r-.5); dia*=1.-.13*smoothstep(.07,.02,min(abs(vR.y-2.38),min(abs(vR.x-1.4),min(abs(vR.x-2.7),abs(vR.x-4.))))); vec3 t=mix(vec3(.30,.315,.34),vec3(1.),on)*L*alb*.35+vec3(1.,.985,.955)*dia*.9; t*=1.-.10*smoothstep(1.2,0.,vR.y); if(uCaptura>.5){gl_FragColor=vec4(t,1.);return;} gl_FragColor=vec4(pow(tono(t),vec3(1./2.2)),.95*uVer); return; }
  #endif
  #ifdef ROTULO
  vec4 dib=texture2D(uDibujo,vUv); alb=pow(dib.rgb,vec3(2.2));
  #endif
  #ifdef HOJAS
  if(dot(N,V)<0.)N=-N;
  #endif
  vec3 R=reflect(-V,N), D=R; bool den=all(greaterThan(vP,uCajaA-.02))&&all(lessThan(vP,uCajaB+.02));
  if(den){ vec3 a=(uCajaA-vP)/R, b=(uCajaB-vP)/R, m=max(a,b); D=vP+R*min(m.x,min(m.y,m.z))-uCentro; }
  float nv=max(dot(N,V),0.), F=.04+(1.-.04)*pow(1.-nv,5.)*(1.-rug*.85);
  vec3 E=uReflejo>.5?textureLod(uEnv,D,pat==10.?0.:1.+rug*5.5).rgb:vec3(dot(L,vec3(.33))); if(!den)E=dot(E,vec3(.33))*.6*L/max(dot(L,vec3(.33)),.02);
  float oc=smoothstep(0.,.45,dot(L,vec3(.33)));
  if(pat==10.){oc=1.; if(!den||uReflejo<.5)E=mix(vec3(.34,.325,.30),vec3(.62,.60,.56),smoothstep(.2,2.4,vR.y));} // un espejo dentro de otro: tono de pared
  #ifdef VIDRIO
  if(!den)E=vec3(.86,.87,.85); // fuera se refleja el cielo
  gl_FragColor=vec4(pow(tono(E*1.1),vec3(1./2.2)),clamp(F*1.3+.03,0.,.75)); return;
  #endif
  vec3 c=alb*L*(1.-met)+E*mix(vec3(F*oc),alb*(.35+.65*oc),met);
  if(pat==11.)c+=alb*L*.35*max(0.,-dot(N,vec3(0.,-1.,0.)));
  c*=mix(vec3(.2,.215,.26),vec3(1.),on);
  if(uCaptura>.5){gl_FragColor=vec4(c,1.);return;}
  c=cuerpo(pow(tono(c),vec3(1./2.2))); c+=(az(gl_FragCoord.xy)-.5)/255.;
  #ifdef ROTULO
  gl_FragColor=vec4(c,dib.a);
  #else
  gl_FragColor=vec4(c,1.);
  #endif
}`;

function ruido() {
  let e = 99; const az = () => (e = (e * 16807) % 2147483647) / 2147483647, n = 256, d = new Uint8Array(n * n * 4);
  for (let c = 0; c < 4; c++) {
    const v = new Float32Array(n * n), oct = c === 3 ? [64, 128] : [4, 8, 16, 32, 64]; let tot = 0;
    oct.forEach((m, o) => { const a = Math.pow(c === 3 ? .9 : .58, o), g = Float32Array.from({ length: m * m }, az); tot += a; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let u = x / n * m, w = y / n * m, i = u | 0, j = w | 0; u -= i; w -= j; u = u * u * (3 - 2 * u); w = w * w * (3 - 2 * w); const i2 = (i + 1) % m, j2 = (j + 1) % m; v[y * n + x] += a * ((g[j * m + i] * (1 - u) + g[j * m + i2] * u) * (1 - w) + (g[j2 * m + i] * (1 - u) + g[j2 * m + i2] * u) * w); } });
    for (let i = 0; i < n * n; i++) d[i * 4 + c] = limita(((v[i] / tot) - .5) * 1.7 + .5, 0, 1) * 255;
  }
  const t = new T.DataTexture(d, n, n, T.RGBAFormat); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}

function dibujo(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.NoColorSpace; t.anisotropy = 8; return t; }
function espaciado(g, txt, x, y, e) { for (const l of txt) { g.fillText(l, x, y); x += g.measureText(l).width + e; } return x; }
/* Letras de trazo fino, como las grabadas en la pared. Cada trazo es una curva en un cuadro de 0 a 1 */
const TRAZO = {
  S: g => { g.moveTo(.9, .2); g.bezierCurveTo(.82, -.02, .12, -.08, .12, .25); g.bezierCurveTo(.12, .52, .92, .44, .92, .75); g.bezierCurveTo(.92, 1.08, .16, 1.06, .06, .78); },
  U: g => { g.moveTo(.08, 0); g.lineTo(.08, .62); g.bezierCurveTo(.08, 1.13, .92, 1.13, .92, .62); g.lineTo(.92, 0); }, I: g => { g.moveTo(.5, 0); g.lineTo(.5, 1); }, T: g => { g.moveTo(.02, 0); g.lineTo(.98, 0); g.moveTo(.5, 0); g.lineTo(.5, 1); },
  E: g => { g.moveTo(.9, 0); g.lineTo(.14, 0); g.lineTo(.14, 1); g.lineTo(.9, 1); g.moveTo(.14, .48); g.lineTo(.78, .48); }, H: g => { g.moveTo(.08, 0); g.lineTo(.08, 1); g.moveTo(.92, 0); g.lineTo(.92, 1); g.moveTo(.08, .5); g.lineTo(.92, .5); },
  O: g => { g.ellipse(.5, .5, .5, .5, 0, 0, 7); }, C: g => { g.ellipse(.52, .5, .5, .5, 0, .75, 5.53); }, '&': g => { g.moveTo(.95, 1); g.bezierCurveTo(.6, .7, .22, .38, .22, .2); g.bezierCurveTo(.22, -.07, .7, -.07, .7, .2); g.bezierCurveTo(.7, .45, .04, .45, .04, .76); g.bezierCurveTo(.04, 1.1, .7, 1.1, .92, .56); }
};
function traza(g, txt, x, y, alto, sep, sube) { [...txt].forEach((l, i) => { const a = alto(i), w = a * ({ I: .3, S: .62, E: .58, T: .66, '&': .7, O: .92, C: .84 }[l] || .74); if (l === ' ') { x += a * .42; return; } g.save(); g.beginPath(); g.translate(x, y - a - (sube ? sube(i) : 0)); g.scale(w, a); TRAZO[l](g); g.restore(); g.stroke(); x += w + sep; }); return x; }
const DIBUJOS = {
  marca: () => dibujo(1600, 368, (g, w, h) => {
    const pasa = (dx, dy, c, lw) => { g.save(); g.translate(dx, dy); g.strokeStyle = c; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; const x = traza(g, 'SUITE HOUSE', 60, 290, i => 122 + Math.max(0, i - 3) * 9, 24); g.translate(x + 74, 290); g.rotate(-Math.PI / 2); traza(g, '&CO', 6, 0, () => 62, 12); g.restore(); };
    pasa(2.5, 3, 'rgba(255,253,248,.9)', 9); pasa(-1.5, -2, 'rgba(84,76,64,.92)', 8); pasa(0, 0, 'rgb(188,180,168)', 6);
  }),
  puerta: n => dibujo(384, 768, (g, w, h) => { const d = g.createLinearGradient(0, 0, w, h); d.addColorStop(0, 'rgba(236,240,238,.34)'); d.addColorStop(.45, 'rgba(246,248,246,.16)'); d.addColorStop(1, 'rgba(232,236,234,.30)'); g.fillStyle = d; g.fillRect(0, 0, w, h); g.fillStyle = 'rgb(34,31,29)'; g.font = '600 44px "Helvetica Neue", Helvetica, Arial, sans-serif'; g.textAlign = 'right'; espaciado(g, n, w - 40, 84, 0); }),
  numero: () => dibujo(256, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgb(28,26,25)'; g.font = '600 84px "Helvetica Neue", Helvetica, Arial, sans-serif'; g.textAlign = 'center'; g.fillText('100', w / 2, 96); }),
  local: () => dibujo(256, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = 'rgb(250,249,246)'; g.font = '600 92px "Helvetica Neue", Helvetica, Arial, sans-serif'; g.textAlign = 'center'; g.fillText('102', w / 2, 98); }),
  salida: () => dibujo(256, 132, (g, w, h) => { g.fillStyle = 'rgb(250,246,242)'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgb(214,28,34)'; g.font = '700 104px "Helvetica Neue", Helvetica, Arial, sans-serif'; g.textAlign = 'center'; g.fillText('EXIT', w / 2, 103); }),
  felpudo: () => dibujo(1000, 600, (g, w, h) => { g.fillStyle = 'rgb(84,75,67)'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgb(38,34,31)'; g.lineWidth = 26; g.strokeRect(13, 13, w - 26, h - 26); g.lineWidth = 7; g.beginPath(); g.arc(w / 2, h / 2, 205, 0, 7); g.stroke(); g.beginPath(); g.arc(w / 2, h / 2, 160, 0, 7); g.stroke(); g.lineWidth = 9; traza(g, 'S', 420, 330, () => 105, 0); traza(g, 'H', 508, 382, () => 105, 0); g.beginPath(); g.moveTo(438, 392); g.lineTo(562, 208); g.stroke(); }),
  nombre: t => dibujo(1024, 256, (g, w, h) => { g.clearRect(0, 0, w, h); if (!t) return; let k = 150; const f = () => { g.font = '700 ' + k + 'px Forum, Georgia, serif'; }; f(); while (k > 40 && g.measureText(t).width + t.length * 10 > w - 60) { k -= 4; f(); } const x = (w - g.measureText(t).width - (t.length - 1) * 10) / 2, y = h / 2 + k * .34; g.fillStyle = 'rgba(70,60,48,.28)'; espaciado(g, t, x + 7, y + 9, 10); g.fillStyle = 'rgba(70,60,48,.35)'; espaciado(g, t, x + 4, y + 5, 10); g.fillStyle = 'rgb(98,66,58)'; espaciado(g, t, x, y, 10); })
};

/* Paseo: s va de 0 a 4, una unidad por parada */
const CLAVES = [
  { s: 0, p: [0, 0, 0], m: [0, 0, 0] }, // la vista desde arriba se calcula aparte
  { s: .5, p: [2.2, 5.0, 14.8], m: [-.4, .9, 2.4] },
  { s: .78, p: [-.9, 1.75, 9.6], m: [-.6, 1.6, 0] },
  { s: 1, p: [-1.15, 1.58, 5.55], m: [1.5, 1.42, 0] },
  { s: 1.4, p: [-.2, 1.56, 4.9], m: [4.2, 1.35, 0] },
  { s: 2, p: [.75, 1.5, 4.15], m: [5.2, 1.36, 2.72] },
  { s: 2.45, p: [.05, 1.54, 3.1], m: [-.05, 1.45, -2] },
  { s: 3, p: [0, 1.55, 1.0], m: [0, 1.42, -8] },
  { s: 3.38, p: [.1, 1.55, -2.1], m: [-.7, 1.4, -5.2] },
  { s: 3.68, p: [.28, 1.54, -4.5], m: [-3.2, 1.35, -5.2] },
  { s: 4, p: [-1.15, 1.55, -4.72], m: [-4.0, 1.12, -5.62] }
];
function curva(K, s, c, i) { // Hermite por tramos: suave y sin pasarse
  const n = K.length; let k = 0; while (k < n - 2 && s > K[k + 1].s) k++; const a = K[k], b = K[k + 1], h = b.s - a.s, t = limita((s - a.s) / h, 0, 1);
  const pend = j => { if (j <= 0 || j >= n - 1) return 0; const d0 = (K[j][c][i] - K[j - 1][c][i]) / (K[j].s - K[j - 1].s), d1 = (K[j + 1][c][i] - K[j][c][i]) / (K[j + 1].s - K[j].s); return d0 * d1 <= 0 ? 0 : 2 * d0 * d1 / (d0 + d1); };
  const t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * a[c][i] + (t3 - 2 * t2 + t) * h * pend(k) + (3 * t2 - 2 * t3) * b[c][i] + (t3 - t2) * h * pend(k + 1);
}

export async function montar({ lienzo, alMover, nombre }) {
  const [la, lb, lv, caja] = await Promise.all([imagen('luz-a.jpg'), imagen('luz-b.jpg'), binario('luz.bin'), new Promise(r => setTimeout(r, 0)).then(() => construir(T))]);
  await Promise.race([Promise.all([document.fonts.load('100px Forum', 'SUITE'), document.fonts.load('100px Forum', '&')]), new Promise(r => setTimeout(r, 1500))]).catch(() => { });

  const dib = new T.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: false, powerPreference: 'high-performance' });
  dib.setClearColor(FONDO, 1); dib.outputColorSpace = T.LinearSRGBColorSpace; dib.toneMapping = T.NoToneMapping;
  const esc = new T.Scene(), cam = new T.PerspectiveCamera(50, 1, .05, 80);
  const tex = i => { const t = new T.Texture(i); t.colorSpace = T.NoColorSpace; t.flipY = false; t.generateMipmaps = false; t.minFilter = t.magFilter = T.LinearFilter; t.needsUpdate = true; return t; };
  const ZONAS = { casa: { a: [-2.3, 0, 0], b: [5.2, 3.4, 6.3], c: [1.2, 1.7, 3.7], px: 256 }, pasillo: { a: [-.8, 0, -9.1], b: [.8, 2.75, 0], c: [0, 1.35, -4.6], px: 256 }, suite: { a: [MEDIDAS.suite.x0, 0, MEDIDAS.suite.z0], b: [MEDIDAS.suite.x1, MEDIDAS.suite.h, MEDIDAS.suite.z1], c: [-2.5, 1.45, -4.85], px: 512 } };
  for (const z of Object.values(ZONAS)) { z.rt = new T.WebGLCubeRenderTarget(z.px, { type: T.HalfFloatType, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter }); z.cam = new T.CubeCamera(.05, 40, z.rt); z.cam.position.fromArray(z.c); }
  const v3 = a => new T.Vector3().fromArray(a), comun = { uRuido: { value: ruido() }, uLuzA: { value: tex(la) }, uLuzB: { value: tex(lb) }, uCorte: { value: caja.mapa.alto / caja.mapa.altoSuite }, uTiempo: { value: 0 }, uViento: { value: 1 }, uMezcla: { value: 0 }, uOla: { value: 0 }, uExpo: { value: 1 }, uCaptura: { value: 0 }, uReflejo: { value: 0 }, uAbierto: { value: 1.12 }, uFondo: { value: new T.Vector3(250 / 255, 247 / 255, 241 / 255) } };
  const grupos = {}; let o = 0, letrero = null;

  for (const m of caja.mallas) {
    const g = new T.BufferGeometry(), u8 = (a, n) => new T.BufferAttribute(a, n, true), nor = new Int8Array(m.n * 4), pro = new Uint8Array(m.n * 4);
    for (let i = 0; i < m.n; i++) { for (let c = 0; c < 3; c++) nor[i * 4 + c] = Math.round(m.nor[i * 3 + c] * 127); pro.set(m.pro.subarray(i * 4, i * 4 + 4), i * 4); }
    g.setAttribute('position', new T.BufferAttribute(m.pos, 3)); const ni = new T.InterleavedBuffer(nor, 4); g.setAttribute('normal', new T.InterleavedBufferAttribute(ni, 3, 0, true));
    g.setAttribute('tinte', u8(m.col, 3)); g.setAttribute('pro', u8(pro, 4)); g.setIndex(new T.BufferAttribute(m.n > 65535 ? m.idx : new Uint16Array(m.idx), 1));
    if (m.uvL) g.setAttribute('uvL', new T.BufferAttribute(m.uvL, 2)); if (m.uv) g.setAttribute('uv', new T.BufferAttribute(m.uv, 2));
    const lee = () => { const a = new Uint8Array(m.n * 3); for (let c = 0; c < 3; c++) for (let i = 0; i < m.n; i++) a[i * 3 + c] = lv[o + c * m.n + i]; o += m.n * 3; return a; };
    if (!m.mapa) { let A = null, B = null; if (m.conf !== 2) A = lee(); if (m.zona === 'suite' && m.conf !== 1) B = lee(); g.setAttribute('luzA', u8(A || B, 3)); if (m.zona === 'suite') g.setAttribute('luzB', u8(B || A, 3)); }
    const z = ZONAS[m.zona], pv = caja.pivotes[m.g] || [0, 0, 0], def = {}, rot = m.capa.startsWith('rotulo:') ? m.capa.slice(7) : '';
    if (m.mapa) def.MAPA = 1; if (m.zona === 'suite') def.SUITE = 1; if (m.uv) def.CONUV = 1; if (m.capa === 'hojas') def.HOJAS = 1; if (m.capa === 'vidrio') def.VIDRIO = 1; if (rot) def.ROTULO = 1; if (m.g === 'olivo') def.VIENTO = 1; if (m.conf) def.APARECE = 1; if (m.capa === 'tela') def.TELA = 1;
    const mat = new T.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, defines: def, uniforms: Object.assign({}, comun, { uEnv: { value: z.rt.texture }, uCajaA: { value: v3(z.a) }, uCajaB: { value: v3(z.b) }, uCentro: { value: v3(z.c) }, uPivote: { value: v3(pv) }, uVer: { value: m.conf === 2 ? 0 : 1 } }) });
    if (m.capa === 'hojas' || m.capa === 'vidrio' || m.capa === 'tela' || rot.startsWith('puerta')) mat.side = T.DoubleSide;
    if (m.capa === 'vidrio' || rot && rot !== 'felpudo' && rot !== 'salida') { mat.transparent = true; mat.depthWrite = false; }
    if (rot) mat.uniforms.uDibujo = { value: rot.startsWith('puerta') ? DIBUJOS.puerta(caja.cuartos[+rot.slice(6)].n) : rot === 'nombre' ? DIBUJOS.nombre(nombre) : DIBUJOS[rot]() }; if (rot === 'nombre') letrero = mat.uniforms.uDibujo;
    const malla = new T.Mesh(g, mat); malla.userData = m; malla.position.fromArray(pv); malla.frustumCulled = m.g !== 'fijo'; if (m.conf === 2) malla.visible = false; if (rot === 'marca' || rot === 'nombre') malla.renderOrder = 1; if (rot === 'numero') malla.renderOrder = 2; if (rot === 'local') malla.renderOrder = 5; if (m.capa === 'vidrio') malla.renderOrder = 3;
    esc.add(malla); (grupos[m.g] = grupos[m.g] || []).push(malla);
    m.nor = m.pro = m.parche = null;
  }
  if (o !== lv.length) throw new Error('La luz no corresponde a esta geometría: vuelve a hornear');
  const porConf = c => esc.children.filter(x => x.userData.conf === c);

  /* Resplandor alrededor de las bombillas */
  (function () {
    const L = caja.luces.filter(l => l.tipo === 'bola'), g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(L.flatMap(l => l.c), 3)); g.setAttribute('tam', new T.Float32BufferAttribute(L.map(l => l.l[0] > 20 ? .62 : .5), 1));
    const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: Object.assign({ uAlto: { value: 800 } }, comun), vertexShader: 'attribute float tam;uniform float uAlto,uOla;varying float f;void main(){vec4 v=modelViewMatrix*vec4(position,1.);float d=-v.z;v.z+=.12;f=smoothstep(0.,1.6,uOla-distance(position.xz,vec2(-.9,6.4)))*smoothstep(16.,6.,d);gl_Position=projectionMatrix*v;gl_PointSize=min(tam*uAlto*projectionMatrix[1][1]/max(d,.3),420.);}', fragmentShader: 'varying float f;uniform float uCaptura;void main(){float r=length(gl_PointCoord-.5)*2.;float a=pow(max(0.,1.-r),2.6)*f*.42*(1.-uCaptura);gl_FragColor=vec4(vec3(1.,.8,.52)*a,1.);}' });
    const p = new T.Points(g, m); p.frustumCulled = false; p.renderOrder = 4; esc.add(p); grupos.halos = p;
  })();

  const vacio = new T.WebGLCubeRenderTarget(1, { type: T.HalfFloatType }); // nunca leer y escribir el mismo reflejo
  function capturar(z) { const mt = esc.children.filter(x => x.material.uniforms.uEnv).map(x => [x.material.uniforms.uEnv, x.material.uniforms.uEnv.value]); mt.forEach(q => { q[0].value = vacio.texture; }); const v = comun.uOla.value, r = comun.uReflejo.value; comun.uOla.value = 60; comun.uReflejo.value = 0; comun.uCaptura.value = 1; dib.setClearColor(0xffffff, 1); ZONAS[z].cam.update(dib, esc); dib.setClearColor(FONDO, 1); comun.uCaptura.value = 0; comun.uReflejo.value = r; comun.uOla.value = v; mt.forEach(q => { q[0].value = q[1]; }); }
  servicioA(0); capturar('casa'); capturar('pasillo'); capturar('suite'); comun.uReflejo.value = 1;

  const E = { s: 0, meta: 0, giro: 0, alza: 0, giroM: 0, alzaM: 0, mx: 0, my: 0, ola: 0, encendido: false, servicio: 1, mezcla: 0, vivo: true, t: 0, margen: 0, margenM: 0, lado: 0 };
  const pos = new T.Vector3(), mira = new T.Vector3(), eu = new T.Euler(0, 0, 0, 'YXZ'); let W = 1, H = 1, escala = Math.min(window.devicePixelRatio || 1, 2);
  function medir() { const r = lienzo.parentElement.getBoundingClientRect(); if (!r.width || !r.height) return; W = r.width; H = r.height; dib.setPixelRatio(escala); dib.setSize(W, H, false); cam.aspect = W / H; grupos.halos.material.uniforms.uAlto.value = H * escala / 2; }
  function camara(s, t) {
    const asp = W / H, el = .84, az = .5 + Math.sin(t * .16) * .2 + E.giro * .9, D = asp >= 1 ? 27 * Math.max(1.14, 1.75 / asp) : 27 * 1.3 / asp, pie = asp < 1 ? 0 : -.6;
    const alto = [Math.sin(az) * Math.cos(el) * D, Math.sin(el) * D, Math.cos(az) * Math.cos(el) * D - 2.2], blanco = [asp < 1 ? 0 : -1.6, pie, asp < 1 ? -1.6 : -1.7]; CLAVES[0].p = alto; CLAVES[0].m = blanco; CLAVES[CLAVES.length - 1].m = asp < 1 ? [-3.55, 1.15, -6.02] : [-4.0, 1.14, -5.74];
    if (asp >= 1) { const c = Math.cos(az), n = Math.sin(az), k = 5.2; blanco[0] = -c * k; blanco[2] = -2.2 + n * k; alto[0] += -c * k; alto[2] += n * k; }
    for (let i = 0; i < 3; i++) { pos.setComponent(i, curva(CLAVES, s, 'p', i)); mira.setComponent(i, curva(CLAVES, s, 'm', i)); }
    cam.position.copy(pos); cam.lookAt(mira); eu.setFromQuaternion(cam.quaternion, 'YXZ'); const f = suave(.6, 1, s); eu.y += (E.giro + E.mx * -.06) * f; eu.x = limita(eu.x + (E.alza + E.my * -.03) * f, -1.2, 1.1); cam.quaternion.setFromEuler(eu);
    const dentro = limita(2 * Math.atan(Math.tan(.66) / asp) * 180 / Math.PI, 46, 70 + 8 * suave(3.4, 4, s)) + (asp >= 1 ? 5 * suave(3.4, 4, s) : 0), fuera = 36; cam.fov = fuera + (dentro - fuera) * suave(.35, .95, s); cam.near = s < .4 ? 2 : .05; cam.far = s < .4 ? 260 : 90; if (E.margen > 1 || E.lado) cam.setViewOffset(W, H, -E.lado * suave(0, .8, s), E.margen / 2, W, H); else cam.clearViewOffset(); cam.updateProjectionMatrix();
  }
  function pinta(dt) {
    E.t += dt; const t = E.t; E.margen += (E.margenM - E.margen) * (1 - Math.exp(-dt * 6)); comun.uTiempo.value = t;
    if (E.encendido && E.ola < 26) E.ola = Math.min(26, E.ola + dt * (5 + E.ola * .55)); comun.uOla.value = E.ola;
    const vel = limita((E.meta - E.s) * 3.2, -.95, .95), ds = Math.abs(E.meta - E.s) < .0008 ? E.meta - E.s : vel * dt; E.s += ds;
    const olvida = Math.exp(-Math.abs(ds) * 9); E.giroM *= olvida; E.alzaM *= olvida; const k = 1 - Math.exp(-dt * 9); E.giro += (E.giroM - E.giro) * k; E.alza += (E.alzaM - E.alza) * k;
    const mz = E.servicio === 2 ? 1 : 0; if (E.mezcla !== mz) { E.mezcla = mz > E.mezcla ? Math.min(1, E.mezcla + dt * 1.7) : Math.max(0, E.mezcla - dt * 1.7); servicioA(E.mezcla); if (E.mezcla === mz) capturar('suite'); }
    const vi = suave(.5, .74, E.s); for (const m of grupos.cortina) { m.visible = vi > .01; m.material.uniforms.uVer.value = vi; } // desde arriba el visillo no estorba
    const ab = suave(.42, .8, E.s) * 1.62; for (const m of grupos.hojaPuerta0) m.rotation.y = -ab; for (const m of grupos.hojaPuerta1) m.rotation.y = ab;
    const pu = suave(3.12, 3.5, E.s) * 1.1; for (const m of grupos.puerta) m.position.z = caja.pivotes.puerta[2] - pu;
    for (const m of grupos.silla) m.rotation.y = suave(3.6, 4, E.s) * (Math.sin(t * .35) * .22 + .35) - (1 - suave(3.5, 4, E.s)) * .7;
    comun.uExpo.value = 1.16 - .1 * suave(.5, 1, E.s) + .66 * suave(2.4, 3, E.s) - .6 * suave(3.45, 3.95, E.s);
    camara(E.s, t); dib.render(esc, cam); if (alMover) alMover(E.s);
  }
  function servicioA(k) { const a = 1 - suave(0, .55, k), b = suave(.45, 1, k); porConf(1).forEach(m => { m.visible = a > .01; m.material.uniforms.uVer.value = a; }); porConf(2).forEach(m => { m.visible = b > .01; m.material.uniforms.uVer.value = b; }); comun.uMezcla.value = k; }

  /* Si el teléfono va justo, baja la nitidez antes que la fluidez */
  let ant = 0, suma = 0, cuadros = 0, id = 0, previa = 0, media = 0, fijo = false; // si bajar la nitidez no acelera nada, la recupera
  function bucle(a) { id = 0; if (!E.vivo) return; const dt = Math.min(.05, (a - ant) / 1000 || .016); if (ant && a - ant < 400) { cuadros++; suma += a - ant; if (cuadros >= 45) { const m = suma / cuadros; cuadros = suma = 0; if (!fijo) { if (previa && m > media * .88) { escala = previa; fijo = true; medir(); } else if (m > 25 && escala > 1) { previa = escala; media = m; escala = Math.max(1, escala - .4); medir(); } else previa = 0; } } } ant = a; pinta(dt); id = requestAnimationFrame(bucle); }
  function sigue(v) { E.vivo = v; if (v && !id) { ant = 0; id = requestAnimationFrame(bucle); } }

  /* Mirar alrededor: arrastrar de lado (el dedo en vertical sigue moviendo la página) */
  let ag = null; const zona = lienzo.parentElement;
  lienzo.addEventListener('pointerdown', e => { ag = { x: e.clientX, y: e.clientY, g: E.giroM, a: E.alzaM, id: e.pointerId, raton: e.pointerType === 'mouse' }; if (ag.raton) lienzo.setPointerCapture(e.pointerId); lienzo.classList.add('agarra'); });
  lienzo.addEventListener('pointermove', e => { if (ag && e.pointerId === ag.id) { const k = 2.1 / Math.min(W, 900); E.giroM = limita(ag.g + (e.clientX - ag.x) * k, E.s < .5 ? -3 : -1.5, E.s < .5 ? 3 : 1.5); if (ag.raton) E.alzaM = limita(ag.a + (e.clientY - ag.y) * k * .7, -.5, .5); } });
  const suelta = () => { ag = null; lienzo.classList.remove('agarra'); }; lienzo.addEventListener('pointerup', suelta); lienzo.addEventListener('pointercancel', suelta);
  zona.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && !ag) { E.mx = e.clientX / W * 2 - 1; E.my = e.clientY / H * 2 - 1; } });
  new ResizeObserver(medir).observe(zona); medir();
  lienzo.addEventListener('webglcontextlost', e => { e.preventDefault(); E.vivo = false; lienzo.dispatchEvent(new CustomEvent('sin3d')); });

  pinta(0);
  return {
    nombre(t) { if (!letrero) return; letrero.value.dispose(); letrero.value = DIBUJOS.nombre(t); },
    encender() { E.encendido = true; }, meta(s) { E.meta = limita(s, 0, 4); }, servicio(n) { E.servicio = n; }, sigue, margen(px, lado) { E.lado = lado || 0; if (!E.margenM && !E.margen) E.margen = px; E.margenM = px; }, girar(d) { E.giroM = limita(E.giroM + d, -1.5, 1.5); },
    estado: () => ({ s: E.s, meta: E.meta, giro: E.giro, servicio: E.servicio, mezcla: E.mezcla, escala, ola: E.ola, triangulos: dib.info.render.triangles, dibujos: dib.info.render.calls }),
    prueba(s, e, n) { E.vivo = false; E.s = E.meta = s; const g = dib.getContext(), b = new Uint8Array(4), fin = () => g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, b); escala = e; medir(); pinta(.016); fin(); const t = performance.now(); for (let i = 0; i < n; i++) { pinta(.016); fin(); } return +((performance.now() - t) / n).toFixed(1); }, // milisegundos por imagen
    foto(s, n, w, h, giro, mg, lado) { E.margen = E.margenM = mg || 0; E.lado = lado || 0; E.vivo = false; E.encendido = true; E.ola = 26; E.s = E.meta = s; E.giro = E.giroM = giro || 0; E.t = 3; E.servicio = n || 1; E.mezcla = n === 2 ? 1 : 0; servicioA(E.mezcla); capturar('suite'); if (w) { W = w; H = h; dib.setPixelRatio(1); dib.setSize(w, h, false); cam.aspect = w / h; grupos.halos.material.uniforms.uAlto.value = h / 2; } pinta(0); return lienzo.toDataURL('image/jpeg', .86); }
  };
}
