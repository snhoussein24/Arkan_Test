import { useEffect, useRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from 'react';
import gsap from 'gsap';

type BaseProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

type AnchorProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type MagneticButtonProps = AnchorProps | ButtonProps;

export function MagneticButton(props: MagneticButtonProps) {
  const { children, className = '', strength = 0.28, ...rest } = props;
  const elRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = elRef.current;
    const inner = innerRef.current;
    if (!el || !inner) return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' });
    const innerXTo = gsap.quickTo(inner, 'x', { duration: 0.35, ease: 'power3.out' });
    const innerYTo = gsap.quickTo(inner, 'y', { duration: 0.35, ease: 'power3.out' });

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);

      const clampedX = Math.max(-14, Math.min(14, relX * strength));
      const clampedY = Math.max(-10, Math.min(10, relY * strength));

      xTo(clampedX);
      yTo(clampedY);
      innerXTo(clampedX * 0.35);
      innerYTo(clampedY * 0.35);
    };

    const handleLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.65,
        ease: 'elastic.out(1, 0.5)',
        overwrite: 'auto',
      });
      gsap.to(inner, {
        x: 0,
        y: 0,
        duration: 0.55,
        ease: 'elastic.out(1, 0.5)',
        overwrite: 'auto',
      });
    };

    el.addEventListener('pointermove', handleMove);
    el.addEventListener('pointerleave', handleLeave);

    return () => {
      el.removeEventListener('pointermove', handleMove);
      el.removeEventListener('pointerleave', handleLeave);
    };
  }, [strength]);

  const innerContent = (
    <span ref={innerRef} className="inline-flex items-center justify-center gap-3 pointer-events-none">
      {children}
    </span>
  );

  if ('href' in props && props.href !== undefined) {
    const anchorRest = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a
        ref={elRef as React.RefObject<HTMLAnchorElement>}
        data-cursor="magnetic"
        className={className}
        {...anchorRest}
      >
        {innerContent}
      </a>
    );
  }

  const buttonRest = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      ref={elRef as React.RefObject<HTMLButtonElement>}
      data-cursor="magnetic"
      className={className}
      {...buttonRest}
    >
      {innerContent}
    </button>
  );
}
