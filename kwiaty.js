// Żywe kwiaty na pierwszym ekranie: płatki lekko falują, rozchylają się i rozpływają w świetle.
// Pozycję i wielkość każdego kwiatu wyznacza zwykły <img> z CSS. Bez WebGL zostają same obrazki.
window.KWIATY = (() => {
  const c = document.getElementById('zywe'), scena = c.parentElement, plany = [...scena.querySelectorAll('.plan')], tel = innerWidth < 821;
  const stan = Object.fromEntries(plany.map((p, i) => [p.dataset.kw, { o: i ? 0 : 1, otw: i ? .4 : 1, s: 1, x: 0, y: 0, r: 0 }]));
  const imgs = Object.fromEntries(plany.map(p => [p.dataset.kw, p.querySelector('img')])), api = { stan, gl: false, stoj: false };
  const bezGl = () => { for (const k in stan) { const q = stan[k], i = imgs[k].parentElement; i.style.opacity = q.o; i.style.visibility = q.o > .001 ? 'visible' : 'hidden'; i.style.transform = `translate(${q.x * 100}%,${q.y * 100}%) scale(${q.s}) rotate(${q.r}rad)`; } };
  api.rysujBez = () => { if (!api.gl) bezGl(); };
  const gl = matchMedia('(prefers-reduced-motion: reduce)').matches ? null : c.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return api;
  const V = `attribute vec2 a;uniform vec2 u_ekran,u_sr,u_rozm;uniform float u_r;varying vec2 v;void main(){v=a;vec2 p=(a-.5)*u_rozm*1.16;float s=sin(u_r),k=cos(u_r);p=vec2(p.x*k-p.y*s,p.x*s+p.y*k)+u_sr;gl_Position=vec4(p.x/u_ekran.x*2.-1.,1.-p.y/u_ekran.y*2.,0.,1.);}`;
  const F = `precision highp float;varying vec2 v;uniform sampler2D t;uniform float u_o,u_otw,u_cz,u_z,u_h;uniform vec2 u_sr0;
    float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
    void main(){vec2 u=(v-.5)*1.16+.5,p=u-u_sr0;float r=length(p),k=atan(p.y,p.x);
      float d=(1.-u_otw);float a=d*.75*r;p*=1.+d*.55*(1.-smoothstep(0.,.75,r));p=mat2(cos(a),-sin(a),sin(a),cos(a))*p;
      float w=smoothstep(.12,.6,r);p+=normalize(p+1e-4)*w*.0062*sin(u_cz*.9+k*3.+r*7.+u_z)+vec2(sin(u_cz*.63+r*5.+u_z),cos(u_cz*.51+k*2.))*w*.0038;
      u=p+u_sr0;vec4 q=(u.x<0.||u.y<0.||u.x>1.||u.y>1.)?vec4(0.):texture2D(t,u);
      float m=smoothstep(0.,.42,u_o*1.42-(n(u*5.+u_z)*.45+r*.75)*.86);gl_FragColor=q*m*smoothstep(0.,.16,gl_FragCoord.y/u_h);}`;
  const FP = `precision highp float;varying vec2 v;uniform vec3 u_k1,u_k2;uniform float u_o,u_m,u_z,u_h;
    void main(){vec2 p=(v-.5)*2.32;p.x+=.18*sin(p.y*1.7+u_z);float y=p.y*.5+.5,sz=.78*pow(max(0.,sin(3.14159*clamp(y,0.,1.)*.93+.12)),.62)*(.55+.45*y);
      float e=sz-abs(p.x);float a=smoothstep(-u_m,u_m,e)*smoothstep(-.02-u_m,.02+u_m,y)*smoothstep(-.02-u_m,.02+u_m,1.-y);
      float zy=.5+.5*sin(p.x*26./(sz+.3)+p.y*1.5);float sw=clamp(.35+.55*y+.28*p.x+.07*zy-.35*exp(-abs(p.x)*14.)*(1.-y),0.,1.);
      gl_FragColor=vec4(mix(u_k1,u_k2,sw),1.)*a*u_o*smoothstep(0.,.16,gl_FragCoord.y/u_h);}`;
  const prog = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); gl.attachShader(p, x); } gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return { p, u }; };
  let K, P, tx = {}, wym = {}, W = 0, H = 0, D = 1, widac = true;
  try { K = prog(V, F); P = prog(V, FP); } catch (e) { console.warn(e.message); return api; }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const SR = { piwonia: [.52, .42], mak: [.62, .42], anemon: [.5, .33] };
  const mierz = () => { D = Math.min(devicePixelRatio || 1, 1.5); W = scena.clientWidth; H = scena.clientHeight; c.width = Math.round(W * D); c.height = Math.round(H * D); const s = scena.getBoundingClientRect(); for (const k in imgs) { const i = imgs[k], b = i.parentElement, t = b.style.transform; b.style.transform = 'none'; const r = b.getBoundingClientRect(); b.style.transform = t; wym[k] = [r.left - s.left + r.width / 2, r.top - s.top + r.height / 2, r.width, r.height]; } };
  // tekstury: z serwera zwykłe pliki, po dwukliku z dysku kopie zapisane w skryptach
  const bitmapa = async k => { let b; if (location.protocol === 'file:') { await new Promise((ok, zle) => { const s = document.createElement('script'); s.src = `img/dane/k-${k}.js`; s.onload = ok; s.onerror = zle; document.head.append(s); }); b = await (await fetch(DANE[k])).blob(); } else b = await (await fetch(`img/k-${k}.webp`)).blob(); return createImageBitmap(b, { premultiplyAlpha: 'premultiply', resizeWidth: tel ? 1000 : 1500, resizeQuality: 'high' }); };
  const wczytaj = async k => { const b = await bitmapa(k), t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, b); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, v); b.close(); tx[k] = t; };
  // spadające płatki, w kolorze bieżącego kwiatu
  const KOL = { piwonia: [[.93, .5, .6], [1, .84, .87]], mak: [[.8, .1, .1], [.98, .42, .3]], anemon: [[.42, .42, .9], [.84, .84, 1]] };
  const los = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })(), pl = Array.from({ length: tel ? 9 : 15 }, (_, i) => ({ x: los(), y: los(), v: .018 + los() * .022, g: i % 5 === 0 ? 1 : .15 + los() * .5, f: los() * 6.3, k: los() * 6.3, w: .2 + los() * .35 }));
  const rysuj = ms => {
    requestAnimationFrame(rysuj); if (!widac || !api.gl || document.hidden) return; const t = ms / 1000;
    gl.viewport(0, 0, c.width, c.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    const sum = Object.values(stan).reduce((a, q) => a + q.o, 0) || 1, k1 = [0, 0, 0], k2 = [0, 0, 0]; for (const k in stan) for (let i = 0; i < 3; i++) { k1[i] += KOL[k][0][i] * stan[k].o / sum; k2[i] += KOL[k][1][i] * stan[k].o / sum; }
    const platki = przod => { gl.useProgram(P.p); gl.uniform1f(P.u.u_h, c.height); gl.uniform2f(P.u.u_ekran, W, H); gl.uniform3fv(P.u.u_k1, k1); gl.uniform3fv(P.u.u_k2, k2); for (const p of pl) { if ((p.g === 1) !== przod) continue; const m = Math.min(W, H * 1.3), y = ((p.y + t * p.v * (przod ? 1.7 : 1) + scrollY / H * (przod ? .5 : .16)) % 1.25) * 1.2 - .2, x = p.x + Math.sin(t * p.w + p.f) * .05, r = m * (przod ? .1 : .022 + p.g * .034), o = Math.cos(t * p.w * 1.3 + p.k); gl.uniform2f(P.u.u_sr, x * W, y * H); gl.uniform2f(P.u.u_rozm, r * (.35 + .65 * Math.abs(o)), r * 1.25); gl.uniform1f(P.u.u_r, p.k + t * p.w * .7); gl.uniform1f(P.u.u_o, przod ? .5 : .85); gl.uniform1f(P.u.u_m, przod ? .34 : .05 + (.5 - p.g) * .16); gl.uniform1f(P.u.u_z, p.f); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } };
    platki(false); gl.useProgram(K.p); gl.uniform1f(K.u.u_h, c.height); gl.uniform2f(K.u.u_ekran, W, H); let z = 0;
    for (const k in stan) { const q = stan[k]; z += 2.1; if (q.o < .004 || !tx[k]) continue; const [x, y, w, h] = wym[k]; gl.bindTexture(gl.TEXTURE_2D, tx[k]); gl.uniform2f(K.u.u_sr, x + q.x * w, y + q.y * h + Math.sin(t * .5 + z) * h * .006); gl.uniform2f(K.u.u_rozm, w * q.s, h * q.s); gl.uniform1f(K.u.u_r, q.r + Math.sin(t * .37 + z) * .012); gl.uniform1f(K.u.u_o, q.o); gl.uniform1f(K.u.u_otw, q.otw); gl.uniform1f(K.u.u_cz, t); gl.uniform1f(K.u.u_z, z); gl.uniform2fv(K.u.u_sr0, SR[k]); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    platki(true);
  };
  c.addEventListener('webglcontextlost', () => { api.gl = false; scena.classList.remove('gl'); bezGl(); });
  new IntersectionObserver(w => { widac = w[0].isIntersecting; }).observe(scena);
  api.gotowe = (async () => { await wczytaj('piwonia'); mierz(); new ResizeObserver(mierz).observe(scena); api.gl = true; for (const k in imgs) imgs[k].parentElement.style.cssText = ''; scena.classList.add('gl'); requestAnimationFrame(rysuj); await wczytaj('mak'); await wczytaj('anemon'); })().catch(e => { console.warn('Zostają zwykłe zdjęcia:', e.message); });
  return api;
})();
