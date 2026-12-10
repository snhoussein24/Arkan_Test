import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onRevealStart: () => void;
  onComplete: () => void;
  brandName?: string;
  brandSubtitle?: string;
}

export function Preloader({
  onRevealStart,
  onComplete,
  brandName = 'أركان',
  brandSubtitle = 'للعمارة والتصميم الداخلي',
}: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onRevealStart();
      onComplete();
      setDone(true);
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onComplete();
        },
      });

      // 1.2s opening sequence with logo reveal + hairline sweep, then upward curtain lift
      tl.fromTo(
        logoRef.current,
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.55, ease: 'power4.out' }
      )
        .fromTo(
          subRef.current,
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.45, ease: 'power3.out' },
          '-=0.35'
        )
        .fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.85, ease: 'power3.inOut' },
          '-=0.35'
        )
        // Pause slightly to complete ~1.2s opening moment before curtain lifts
        .to(
          [logoRef.current, subRef.current, lineRef.current],
          {
            y: -24,
            opacity: 0,
            duration: 0.35,
            ease: 'power2.in',
          },
          '+=0.15'
        )
        .add(() => {
          onRevealStart();
        }, '-=0.12')
        .to(
          rootRef.current,
          {
            yPercent: -100,
            duration: 0.85,
            ease: 'power4.inOut',
          },
          '-=0.1'
        );
    }, rootRef);

    return () => ctx.revert();
  }, [onComplete, onRevealStart]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] bg-ink flex flex-col items-center justify-center px-6 select-none overflow-hidden will-change-transform"
    >
      <div className="absolute inset-0 pointer-events-none preloader-glow" />
      <div className="relative flex flex-col items-center text-center">
        <div className="overflow-hidden py-2 px-4">
          <span
            ref={logoRef}
            className="block font-serif text-6xl sm:text-7xl md:text-8xl text-gold leading-none tracking-normal opacity-0"
          >
            {brandName}
          </span>
        </div>
        <div className="overflow-hidden mt-3">
          <span
            ref={subRef}
            className="block text-xs sm:text-sm text-mute tracking-wide opacity-0"
          >
            {brandSubtitle}
          </span>
        </div>
        <div className="w-36 sm:w-44 h-px bg-gold/20 mt-6 overflow-hidden">
          <div
            ref={lineRef}
            className="w-full h-full bg-gold rtl:origin-right ltr:origin-left scale-x-0"
          />
        </div>
      </div>
    </div>
  );
}
