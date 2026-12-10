import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

type CursorMode = 'default' | 'interactive' | 'project';

interface CustomCursorProps {
  theme: 'light' | 'dark';
  label: string;
}

export function CustomCursor({ theme, label: cursorLabel }: CustomCursorProps) {
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const visibleRef = useRef(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!finePointer || reducedMotion) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    const ring = ringRef.current;
    if (!ring) return;

    gsap.set(ring, { xPercent: -50, yPercent: -50, opacity: 0 });

    const xToRing = gsap.quickTo(ring, 'x', { duration: 0.24, ease: 'power3.out' });
    const yToRing = gsap.quickTo(ring, 'y', { duration: 0.24, ease: 'power3.out' });

    const handleMove = (clientX: number, clientY: number, targetEl: EventTarget | null) => {
      if (!visibleRef.current) {
        visibleRef.current = true;
        gsap.to(ring, { opacity: 1, duration: 0.2, ease: 'power2.out' });
      }

      xToRing(clientX);
      yToRing(clientY);

      const target = targetEl as HTMLElement | null;
      if (!target) return;

      if (target.closest('[data-cursor="project"]')) {
        setMode('project');
      } else if (target.closest('a, button, [role="tab"], [data-cursor="magnetic"]')) {
        setMode('interactive');
      } else {
        setMode('default');
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      handleMove(e.clientX, e.clientY, e.target);
    };

    const onMouseMove = (e: MouseEvent) => {
      handleMove(e.clientX, e.clientY, e.target);
    };

    const onPointerLeave = () => {
      visibleRef.current = false;
      gsap.to(ring, { opacity: 0, duration: 0.2 });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!ring || !label) return;

    const isDark = theme === 'dark';

    if (mode === 'project') {
      gsap.to(ring, {
        scale: 2.65,
        backgroundColor: isDark ? 'rgba(12, 12, 14, 0.58)' : 'rgba(246, 243, 236, 0.86)',
        borderColor: isDark ? 'rgba(200, 169, 110, 0.85)' : 'rgba(142, 107, 46, 0.9)',
        duration: 0.32,
        ease: 'power3.out',
      });
      gsap.to(label, { opacity: 1, scale: 1, duration: 0.25, ease: 'power2.out' });
    } else if (mode === 'interactive') {
      gsap.to(ring, {
        scale: 1.35,
        backgroundColor: isDark ? 'rgba(200, 169, 110, 0.08)' : 'rgba(142, 107, 46, 0.1)',
        borderColor: isDark ? 'rgba(200, 169, 110, 0.7)' : 'rgba(142, 107, 46, 0.75)',
        duration: 0.25,
        ease: 'power3.out',
      });
      gsap.to(label, { opacity: 0, scale: 0.8, duration: 0.15 });
    } else {
      gsap.to(ring, {
        scale: 1,
        backgroundColor: 'rgba(200, 169, 110, 0)',
        borderColor: isDark ? 'rgba(200, 169, 110, 0.45)' : 'rgba(142, 107, 46, 0.5)',
        duration: 0.28,
        ease: 'power3.out',
      });
      gsap.to(label, { opacity: 0, scale: 0.8, duration: 0.15 });
    }
  }, [enabled, mode, theme]);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[90] w-9 h-9 rounded-full border border-gold/50 pointer-events-none flex items-center justify-center will-change-transform"
    >
      <span
        ref={labelRef}
        className="text-[5.5px] font-medium text-gold tracking-wide opacity-0 select-none whitespace-nowrap"
      >
        {cursorLabel}
      </span>
    </div>
  );
}
