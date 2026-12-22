import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(true);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      setEnabled(false);
      return;
    }

    let pointerX = -100;
    let pointerY = -100;
    let ringX = -100;
    let ringY = -100;
    let hasPointerPosition = false;
    let hovering = false;
    let animationFrame: number | null = null;

    const animate = () => {
      dotRef.current?.style.setProperty('transform', `translate3d(${pointerX - 4}px, ${pointerY - 4}px, 0)`);

      ringX += (pointerX - ringX) * 0.45;
      ringY += (pointerY - ringY) * 0.45;
      ringRef.current?.style.setProperty('transform', `translate3d(${ringX - (hovering ? 20 : 12)}px, ${ringY - (hovering ? 20 : 12)}px, 0)`);

      if (Math.abs(pointerX - ringX) > 0.1 || Math.abs(pointerY - ringY) > 0.1) {
        animationFrame = window.requestAnimationFrame(animate);
      } else {
        ringX = pointerX;
        ringY = pointerY;
        animationFrame = null;
      }
    };

    function move(e: PointerEvent) {
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!hasPointerPosition) {
        ringX = pointerX;
        ringY = pointerY;
        hasPointerPosition = true;
      }

      const target = e.target;
      const nextHovering = target instanceof Element && !!target.closest('a, button, [data-cursor="hover"]');
      if (nextHovering !== hovering) {
        hovering = nextHovering;
        ringRef.current?.style.setProperty('width', hovering ? '40px' : '24px');
        ringRef.current?.style.setProperty('height', hovering ? '40px' : '24px');
        ringRef.current?.style.setProperty('opacity', hovering ? '0.9' : '0.5');
      }

      if (animationFrame === null) animationFrame = window.requestAnimationFrame(animate);
    }

    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed z-[9999] h-2 w-2 rounded-full bg-red-neon mix-blend-screen will-change-transform"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed z-[9998] h-6 w-6 rounded-full border border-red-glow/50 opacity-50 mix-blend-screen transition-[width,height,opacity] duration-200 ease-out will-change-transform"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />
    </>
  );
}
