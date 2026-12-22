import { useEffect, useState } from 'react';

const TILT = [0, 5, -4]; // degrees per slot: hero, "what I can help with", about

const MIN_TRAVEL = 320; // px of scroll a flip always gets, even when a tall screen shows both slots at once

const clamp = (v) => Math.max(0, Math.min(1, v));
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/**
 * A portrait card that travels between three slots while the page scrolls,
 * flipping half a turn per section: photo -> fun facts -> photo.
 * `wrapRef` is the positioned container; `slotRefs` are three empty boxes that mark where the card rests.
 */
export default function FlyingCard({ wrapRef, slotRefs }) {
  const [s, setS] = useState(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const wrap = wrapRef.current;
      const slots = slotRefs.map((r) => r.current);
      if (!wrap || slots.some((x) => !x)) return;
      const wr = wrap.getBoundingClientRect();
      const P = slots.map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.left - wr.left, y: r.top - wr.top, w: r.width, h: r.height, c: r.top + r.height / 2 };
      });
      const vc = window.innerHeight * 0.55;
      // Scroll positions where the card leaves / reaches each slot. Never below 0, so the photo
      // always faces forward at the top of the page, whatever the screen height.
      const y = window.scrollY;
      const at = (p) => p.c + y - vc;
      const s0 = Math.max(0, at(P[0]));
      const s1 = Math.max(s0 + MIN_TRAVEL, at(P[1]));
      const s2 = Math.max(s1 + MIN_TRAVEL, at(P[2]));
      let i = 0;
      let t = clamp((y - s0) / (s1 - s0));
      if (t >= 1) {
        i = 1;
        t = clamp((y - s1) / (s2 - s1));
      }
      const e = ease(t);
      const a = P[i];
      const b = P[i + 1];
      const L = (u, v) => u + (v - u) * e;
      const ry = reduce ? Math.round(i + e) * 180 : (i + e) * 180;
      setS({ x: L(a.x, b.x), y: L(a.y, b.y), w: L(a.w, b.w), h: L(a.h, b.h), ry, rz: L(TILT[i], TILT[i + 1]) });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    const t1 = setTimeout(measure, 300); // after fonts settle
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      clearTimeout(t1);
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [wrapRef, slotRefs]);

  const style = s
    ? { left: s.x, top: s.y, width: s.w, height: s.h, opacity: 1 }
    : { opacity: 0 };
  const inner = s ? { transform: `rotateZ(${s.rz.toFixed(2)}deg) rotateY(${s.ry.toFixed(1)}deg)` } : undefined;
  const showingBack = s ? Math.round(s.ry / 180) % 2 === 1 : false;

  return (
    <div className="fly" style={style}>
      <div className="fly-inner" style={inner}>
        <div className="fly-face fly-front" aria-hidden={showingBack || undefined}>
          <img src="/assets/img/portrait.jpg" alt="Minh Nguyen at Google Singapore" />
        </div>
        <div className="fly-face fly-back" aria-hidden={!showingBack || undefined}>
          <p className="d fly-back-title">
            Fun facts
            <br />
            about me
          </p>
          <ul>
            <li>→ Business &amp; marketing grad, UEH</li>
            <li>→ Designing since 2024</li>
            <li>→ Grew up in the Mekong Delta</li>
            <li>→ Half-marathon runner, 21 km this year</li>
            <li>→ Plays electric guitar</li>
            <li>→ INFJ · Leo</li>
            <li>→ Hikes on weekends</li>
          </ul>
          <p className="fly-back-foot">Minh Nguyen · Ho Chi Minh City</p>
        </div>
      </div>
    </div>
  );
}
