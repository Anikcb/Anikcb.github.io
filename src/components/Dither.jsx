import { useEffect, useRef } from 'react';

/*
 * Dither: animated noise waves drawn through an 8x8 ordered-dither (Bayer) pattern,
 * with a ripple that follows the cursor. Adapted from the React Bits "Dither" background,
 * written in plain WebGL so the site does not need three.js.
 *
 * Colours come from CSS: `color` is the dot ink, `border-color` the accent,
 * `outline-color` the page background (see .gl in styles.css).
 */

const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

const FRAG = `precision highp float;
uniform vec2 r;uniform float t;uniform vec2 m;uniform vec3 bg;uniform vec3 ink;uniform vec3 acc;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.03;a*=0.5;}return v;}
float b2(vec2 a){a=floor(a);return fract(dot(a,vec2(0.5,a.y*0.75)));}
float b4(vec2 a){return b2(0.5*a)*0.25+b2(a);}
float b8(vec2 a){return b4(0.5*a)*0.25+b2(a);}
void main(){
 float ps=4.0;
 vec2 cell=floor(gl_FragCoord.xy/ps);
 vec2 uv=cell*ps/r.y;
 vec2 q=uv*2.0;
 float w=fbm(q+vec2(t*0.05,-t*0.03)+fbm(q*1.4-vec2(t*0.04))*1.3);
 float v=smoothstep(0.36,0.9,w)*0.62;
 vec2 mp=vec2(m.x*r.x/r.y,m.y);
 float dm=length(uv-mp);
 v+=0.32*exp(-dm*dm*16.0)*(0.55+0.45*sin(dm*38.0-t*3.0));
 vec2 s=gl_FragCoord.xy/r;
 v*=smoothstep(0.3,0.85,s.x)*mix(0.6,1.0,smoothstep(0.1,0.8,s.y));
 float on=step(b8(cell),v*0.9);
 vec3 dc=mix(mix(bg,ink,0.13),mix(bg,acc,0.75),smoothstep(0.55,0.85,v));
 gl_FragColor=vec4(mix(bg,dc,on),1.0);
}`;

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Dither({ className = 'gl' }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    let gl;
    try { gl = canvas.getContext('webgl', { antialias: false }); } catch { /* no WebGL */ }
    if (!gl) { canvas.setAttribute('data-fail', ''); return; }

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
      return sh;
    };
    const prog = gl.createProgram();
    try {
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      gl.useProgram(prog);
    } catch (e) {
      console.warn(e);
      canvas.setAttribute('data-fail', '');
      return;
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'a');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (name) => gl.getUniformLocation(prog, name);
    const uR = u('r'), uT = u('t'), uM = u('m'), uBg = u('bg'), uInk = u('ink'), uAcc = u('acc');
    // Let the browser convert any CSS colour format (rgb(), color(srgb …), oklch(), display-p3 …)
    // to sRGB bytes by painting one pixel on a 2D canvas, instead of parsing the string ourselves.
    const probe = document.createElement('canvas');
    probe.width = probe.height = 1;
    const pctx = probe.getContext('2d', { willReadFrequently: true });
    const rgb = (css, fallback) => {
      pctx.clearRect(0, 0, 1, 1);
      pctx.fillStyle = fallback;
      pctx.fillStyle = css;
      pctx.fillRect(0, 0, 1, 1);
      const d = pctx.getImageData(0, 0, 1, 1).data;
      return [d[0] / 255, d[1] / 255, d[2] / 255];
    };

    const still = reducedMotion();
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    const t0 = performance.now();
    let cols = null, mx = 0.75, my = 0.6, tx = 0.75, ty = 0.6, raf = 0, visible = true;

    const draw = (ms) => {
      if (!cols) {
        const cs = getComputedStyle(canvas);
        cols = [rgb(cs.outlineColor, '#ffffff'), rgb(cs.color, '#121110'), rgb(cs.borderTopColor, '#e8461a')];
      }
      mx += (tx - mx) * 0.06;
      my += (ty - my) * 0.06;
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform1f(uT, ms / 1000);
      gl.uniform2f(uM, mx, my);
      gl.uniform3fv(uBg, cols[0]);
      gl.uniform3fv(uInk, cols[1]);
      gl.uniform3fv(uAcc, cols[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const fit = () => {
      canvas.width = Math.max(1, (canvas.clientWidth * dpr) | 0);
      canvas.height = Math.max(1, (canvas.clientHeight * dpr) | 0);
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw(still ? 9000 : performance.now() - t0);
    };
    const loop = () => {
      if (visible) draw(performance.now() - t0);
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width;
      ty = 1 - (e.clientY - r.top) / r.height;
    };

    const ro = new ResizeObserver(fit);
    ro.observe(canvas);
    const io = new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; });
    io.observe(canvas);
    window.addEventListener('pointermove', onMove);
    if (!still) loop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <canvas className={className} ref={ref} aria-hidden="true" />;
}
