import { useEffect, useRef, useState } from 'react';

/*
 * CountUp: counts from 0 to `to` the first time the number scrolls into view.
 * Adapted from the React Bits "CountUp" text animation. It renders the final
 * value until then, so the real number is always there without JavaScript timing.
 */
export default function CountUp({ to, duration = 1400 }) {
  const ref = useRef(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        let start;
        const step = (t) => {
          if (start === undefined) start = t;
          const p = Math.min(1, (t - start) / duration);
          setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, duration]);

  return <span ref={ref}>{value}</span>;
}
