import { useEffect, useRef } from 'react';

/*
 * PixelCard: on hover or focus, a grid of small pixels shimmers in from the
 * card's centre behind the content, then fades out on leave.
 * Adapted from the React Bits "PixelCard" component.
 */

const COLOURS = ['#e8461a', '#f2b7a2', '#e4e0d9', '#d3cec6'];
const GAP = 8;

export default function PixelCard({ href, className = 'pc', children }) {
  const wrap = useRef(null);
  const canvas = useRef(null);
  const state = useRef({ px: [], on: false, raf: 0, t0: 0, w: 0, h: 0, ctx: null });

  const build = () => {
    const S = state.current;
    const c = canvas.current;
    const w = wrap.current.clientWidth;
    const h = wrap.current.clientHeight;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = w * dpr;
    c.height = h * dpr;
    const ctx = c.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const far = Math.hypot(w / 2, h / 2);
    const px = [];
    for (let x = 0; x < w; x += GAP) {
      for (let y = 0; y < h; y += GAP) {
        px.push({
          x, y, s: 0,
          max: 1 + Math.random() * 2.2,
          phase: Math.random() * 6.28,
          speed: 1 + Math.random() * 2,
          colour: COLOURS[(Math.random() * COLOURS.length) | 0],
          delay: (Math.hypot(x - w / 2, y - h / 2) / far) * 380,
        });
      }
    }
    Object.assign(S, { px, ctx, w, h });
  };

  const tick = (t) => {
    const S = state.current;
    const elapsed = t - S.t0;
    S.ctx.clearRect(0, 0, S.w, S.h);
    S.ctx.globalAlpha = 0.45;
    let alive = false;
    for (const p of S.px) {
      const target = S.on && elapsed > p.delay ? p.max * (0.6 + 0.4 * Math.sin((t / 1000) * p.speed + p.phase)) : 0;
      p.s += (target - p.s) * 0.14;
      if (p.s > 0.05) {
        alive = true;
        S.ctx.fillStyle = p.colour;
        S.ctx.fillRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s);
      }
    }
    S.raf = alive || S.on ? requestAnimationFrame(tick) : 0;
  };

  const enter = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const S = state.current;
    if (!S.px.length || S.w !== wrap.current.clientWidth || S.h !== wrap.current.clientHeight) build();
    S.on = true;
    S.t0 = performance.now();
    if (!S.raf) S.raf = requestAnimationFrame(tick);
  };
  const leave = () => { state.current.on = false; };

  useEffect(() => () => cancelAnimationFrame(state.current.raf), []);

  const props = {
    className,
    ref: wrap,
    onMouseEnter: enter,
    onMouseLeave: leave,
    onFocus: enter,
    onBlur: leave,
  };
  const inner = (
    <>
      <canvas ref={canvas} aria-hidden="true" />
      {children}
    </>
  );

  return href ? (
    <a {...props} href={href} target="_blank" rel="noopener noreferrer">{inner}</a>
  ) : (
    <div {...props}>{inner}</div>
  );
}
