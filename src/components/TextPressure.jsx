import { useEffect, useRef, useState } from 'react';

/*
 * TextPressure: each letter of a variable font grows wider and heavier as the
 * cursor gets close. Adapted from the React Bits "TextPressure" text animation.
 * With no cursor (touch screens, or the mouse idle) a virtual cursor drifts across
 * the text so the effect stays alive.
 *
 * Needs a font with 'wdth' and 'wght' axes (Archivo here).
 */

const REST = { wdth: 100, wght: 380 };
const PEAK = { wdth: 114, wght: 600 };
const MAX_FONT_SIZE = 168;

export default function TextPressure({ lines }) {
  const box = useRef(null);
  const spans = useRef([]);
  const [fontSize, setFontSize] = useState(120);

  useEffect(() => {
    const el = box.current;

    // Size the text so the longest line fills the box, with a little room to swell.
    const fit = () => {
      const probe = document.createElement('span');
      probe.style.cssText =
        "position:absolute;visibility:hidden;white-space:nowrap;font-family:Archivo,sans-serif;" +
        "font-size:100px;letter-spacing:-.035em;font-variation-settings:'wdth' 104,'wght' 450";
      probe.textContent = lines.reduce((a, b) => (b.length > a.length ? b : a), '');
      document.body.appendChild(probe);
      const w = probe.getBoundingClientRect().width;
      probe.remove();
      setFontSize(Math.max(40, Math.min(MAX_FONT_SIZE, (el.clientWidth / w) * 100 * 0.9)));
    };
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    document.fonts?.ready.then(fit);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return () => ro.disconnect();
    }

    let mx = -1e4, my = -1e4, cx = -1e4, cy = -1e4, lastMove = 0, raf = 0;
    const onMove = (e) => { mx = e.clientX; my = e.clientY; lastMove = performance.now(); };

    const frame = (t) => {
      const r = el.getBoundingClientRect();
      if (performance.now() - lastMove > 2500) {
        const p = t / 1000;
        mx = r.left + r.width * (0.5 + 0.45 * Math.sin(p * 0.6));
        my = r.top + r.height * (0.5 + 0.3 * Math.sin(p * 1.1));
      }
      if (cx < -9e3) { cx = mx; cy = my; }
      cx += (mx - cx) * 0.12;
      cy += (my - cy) * 0.12;

      const reach = Math.max(160, r.width * 0.28);
      for (const s of spans.current) {
        if (!s) continue;
        const b = s.getBoundingClientRect();
        const d = Math.hypot(cx - (b.left + b.width / 2), cy - (b.top + b.height / 2));
        const f = Math.max(0, 1 - d / reach);
        const e = f * f * (3 - 2 * f);
        const wdth = REST.wdth + (PEAK.wdth - REST.wdth) * e;
        const wght = REST.wght + (PEAK.wght - REST.wght) * e;
        s.style.fontVariationSettings = `'wdth' ${wdth.toFixed(1)}, 'wght' ${wght | 0}`;
      }
      raf = requestAnimationFrame(frame);
    };

    window.addEventListener('pointermove', onMove);
    raf = requestAnimationFrame(frame);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, [lines]);

  let k = 0;
  return (
    <h1 className="tp" ref={box} style={{ fontSize: `${fontSize}px` }} aria-label={lines.join(' ')}>
      {lines.map((line, li) => (
        <span className="l" key={li} aria-hidden="true">
          {[...line].map((ch) => {
            const i = k++;
            return (
              <span className="c" key={i} ref={(node) => { spans.current[i] = node; }}>
                {ch}
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}
