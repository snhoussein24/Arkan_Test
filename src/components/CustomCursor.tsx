import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

type CursorMode = 'default' | 'interactive' | 'project';

interface CustomCursorProps {
  theme: 'light' | 'dark';
}

export function CustomCursor({ theme }: CustomCursorProps) {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const visibleRef = useRef(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!finePointer || reducedMotion) {
      setEnabled(false);
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    gsap.set([ring, dot], { xPercent: -50, yPercent: -50, opacity: 0 });

    const xToRing = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
    const yToRing = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });
    const xToDot = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power2.out' });
    const yToDot = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power2.out' });

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;

      if (!visibleRef.current) {
        visibleRef.current = true;
        gsap.to([ring, dot], { opacity: 1, duration: 0.25, ease: 'power2.out' });
      }

      xToRing(e.clientX);
      yToRing(e.clientY);
      xToDot(e.clientX);
      yToDot(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('[data-cursor="project"]')) {
        setMode('project');
      } else if (target.closest('a, button, [role="tab"], [data-cursor="magnetic"]')) {
        setMode('interactive');
      } else {
        setMode('default');
      }
    };

    const onPointerLeave = () => {
      visibleRef.current = false;
      gsap.to([ring, dot], { opacity: 0, duration: 0.2 });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!ring || !dot || !label) return;

    const isDark = theme === 'dark';

    if (mode === 'project') {
      gsap.to(ring, {
        scale: 2.65,
        backgroundColor: isDark ? 'rgba(12, 12, 14, 0.58)' : 'rgba(246, 243, 236, 0.86)',
        borderColor: isDark ? 'rgba(200, 169, 110, 0.85)' : 'rgba(142, 107, 46, 0.9)',
        duration: 0.32,
        ease: 'power3.out',
      });
      gsap.to(dot, { scale: 0, opacity: 0, duration: 0.2 });
      gsap.to(label, { opacity: 1, scale: 1, duration: 0.25, ease: 'power2.out' });
    } else if (mode === 'interactive') {
      gsap.to(ring, {
        scale: 1.45,
        backgroundColor: isDark ? 'rgba(200, 169, 110, 0.08)' : 'rgba(142, 107, 46, 0.1)',
        borderColor: isDark ? 'rgba(200, 169, 110, 0.75)' : 'rgba(142, 107, 46, 0.8)',
        duration: 0.25,
        ease: 'power3.out',
      });
      gsap.to(dot, { scale: 0.5, opacity: 0.5, duration: 0.2 });
      gsap.to(label, { opacity: 0, scale: 0.8, duration: 0.15 });
    } else {
      gsap.to(ring, {
        scale: 1,
        backgroundColor: 'rgba(200, 169, 110, 0)',
        borderColor: isDark ? 'rgba(200, 169, 110, 0.55)' : 'rgba(142, 107, 46, 0.6)',
        duration: 0.28,
        ease: 'power3.out',
      });
      gsap.to(dot, { scale: 1, opacity: visibleRef.current ? 1 : 0, duration: 0.2 });
      gsap.to(label, { opacity: 0, scale: 0.8, duration: 0.15 });
    }
  }, [enabled, mode, theme]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[90] w-9 h-9 rounded-full border border-gold/55 pointer-events-none flex items-center justify-center will-change-transform backdrop-blur-[2px]"
      >
        <span
          ref={labelRef}
          className="text-[5.5px] font-medium text-gold tracking-wide opacity-0 select-none whitespace-nowrap"
        >
          استعرض
        </span>
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[91] w-1.5 h-1.5 rounded-full bg-gold pointer-events-none will-change-transform"
      />
    </>
  );
}
