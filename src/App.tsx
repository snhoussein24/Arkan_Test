import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Moon, Sun } from 'lucide-react';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { MagneticButton } from './components/MagneticButton';
import { ProjectModal, type ProjectItem } from './components/ProjectModal';
import { CONTENT, mergeExternalContent, type Language, type LocaleContent } from './i18n';
import { buildProjectInquiryMessage, buildWhatsAppUrl } from './utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

const formatStatNumber = (n: number, lang: Language) =>
  Math.round(n).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US', { useGrouping: false });

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const panelBodyRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const heroTlRef = useRef<gsap.core.Timeline | null>(null);

  const [contentMap, setContentMap] = useState<Record<Language, LocaleContent>>(CONTENT);
  const [contentVersion, setContentVersion] = useState(0);

  const [lang, setLang] = useState<Language>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.lang === 'en' ? 'en' : 'ar';
    }
    return 'ar';
  });
  const langRef = useRef<Language>(lang);
  langRef.current = lang;

  const [activeStep, setActiveStep] = useState(0);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [preloaderActive, setPreloaderActive] = useState(true);
  const [showFloatingWhatsapp, setShowFloatingWhatsapp] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'dark';
  });

  const t = contentMap[lang];
  const whatsappHref = buildWhatsAppUrl(t.studio.whatsappNumber, t.studio.whatsappMessage);
  const selectedProject: ProjectItem | null = selectedProjectId
    ? t.projects.items.find((p) => p.id === selectedProjectId) ?? null
    : null;
  const selectedProjectWhatsappHref = selectedProject
    ? buildWhatsAppUrl(
        t.studio.whatsappNumber,
        buildProjectInquiryMessage(selectedProject.title, lang, selectedProject.location)
      )
    : undefined;

  // Fetch dynamic CMS content from /content.json with static fallback
  useEffect(() => {
    let cancelled = false;

    fetch('/content.json', { cache: 'no-cache' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((rawJson: unknown) => {
        if (cancelled) return;
        setContentMap((prev) => mergeExternalContent(prev, rawJson));
        setContentVersion((v) => v + 1);
      })
      .catch(() => {
        // Keep static fallback CONTENT silently if /content.json fails to load
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Refresh ScrollTrigger and sync dynamic counters after external content renders
  useEffect(() => {
    if (contentVersion === 0) return;

    const rafId = requestAnimationFrame(() => {
      document.querySelectorAll<HTMLElement>('.count').forEach((el) => {
        const target = Number(el.dataset.to ?? 0);
        if (el.dataset.counted === 'true') {
          el.dataset.val = String(target);
          el.textContent = formatStatNumber(target, langRef.current);
        }
      });
      ScrollTrigger.refresh();
    });

    return () => cancelAnimationFrame(rafId);
  }, [contentVersion]);

  // Reveal floating WhatsApp button gently after user scrolls past initial hero view
  useEffect(() => {
    const onScroll = () => {
      setShowFloatingWhatsapp(window.scrollY > 180);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('arkan-theme', theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = contentMap[lang].metaTitle;
    try {
      localStorage.setItem('arkan-lang', lang);
    } catch {
      // Ignore storage errors in restricted contexts
    }

    // Reformat any already-counted or resting stat numbers immediately on language toggle
    document.querySelectorAll<HTMLElement>('.count').forEach((el) => {
      const currentVal = Number(el.dataset.val ?? 0);
      el.textContent = formatStatNumber(currentVal, lang);
    });

    ScrollTrigger.refresh();
  }, [lang, contentMap]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  }, []);

  const handleRevealStart = useCallback(() => {
    if (heroTlRef.current) {
      heroTlRef.current.play(0);
    }
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderActive(false);
    if (lenisRef.current) {
      lenisRef.current.start();
    }
    ScrollTrigger.refresh();
  }, []);

  // Initialize Lenis smooth scroll + GSAP ScrollTrigger choreography
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    ScrollTrigger.config({ ignoreMobileResize: true });

    let lenis: Lenis | null = null;
    let tickerCallback: ((time: number) => void) | null = null;

    if (!reduce) {
      lenis = new Lenis({
        duration: 1.2,
        easing: (tVal) => Math.min(1, 1.001 - Math.pow(2, -10 * tVal)),
        touchMultiplier: 1.1,
      });
      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);

      tickerCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      // Animated locale-aware numeral counters
      document.querySelectorAll<HTMLElement>('.count').forEach((el) => {
        const initialTo = Number(el.dataset.to ?? 0);
        if (reduce) {
          el.dataset.counted = 'true';
          el.dataset.val = String(initialTo);
          el.textContent = formatStatNumber(initialTo, langRef.current);
          return;
        }
        el.dataset.val = '0';
        el.textContent = formatStatNumber(0, langRef.current);
        const state = { val: 0 };
        ScrollTrigger.create({
          trigger: el,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            const target = Number(el.dataset.to ?? initialTo);
            gsap.to(state, {
              val: target,
              duration: 2.1,
              ease: 'power3.out',
              onUpdate: () => {
                el.dataset.val = String(state.val);
                el.textContent = formatStatNumber(state.val, langRef.current);
              },
              onComplete: () => {
                el.dataset.counted = 'true';
              },
            });
          },
        });
      });

      if (reduce) {
        gsap.set('#hero-sub, #hero-cta', { opacity: 1, y: 0 });
        return;
      }

      // Prepare hero load timeline (paused until Preloader curtain lifts)
      const heroTl = gsap.timeline({ paused: true, defaults: { ease: 'power4.out' } });
      heroTl
        .from('#nav', { yPercent: -100, opacity: 0, duration: 0.9 })
        .fromTo(
          '#hero-bg',
          { scale: 1.06 },
          { scale: 1, duration: 1.6, ease: 'power3.out' },
          '<'
        )
        .from(
          '#hero h1 .line > span',
          { yPercent: 115, duration: 1.25, stagger: 0.16 },
          '-=1.2'
        )
        .fromTo(
          '#hero-sub',
          { y: 24, opacity: 0 },
          { opacity: 1, y: 0, duration: 0.95 },
          '-=0.8'
        )
        .fromTo(
          '#hero-cta',
          { y: 24, opacity: 0 },
          { opacity: 1, y: 0, duration: 0.95 },
          '-=0.82'
        );

      heroTlRef.current = heroTl;

      // Scroll dot indicator loop
      gsap.fromTo(
        '#scroll-dot',
        { y: -16 },
        { y: 40, duration: 1.6, repeat: -1, ease: 'power2.inOut' }
      );

      // Responsive MatchMedia for smooth desktop & mobile motion
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: '(min-width: 768px)',
          isMobile: '(max-width: 767px)',
        },
        (context) => {
          const { isMobile } = context.conditions as {
            isDesktop: boolean;
            isMobile: boolean;
          };

          // Project cards: Clip-Path Curtain Reveal + Real Scroll Parallax
          document.querySelectorAll<HTMLElement>('.project').forEach((projectEl) => {
            const frame = projectEl.querySelector<HTMLElement>('.proj-frame');
            const img = projectEl.querySelector<HTMLElement>('.proj-img');
            const fullImg = projectEl.querySelector<HTMLElement>('.proj-img-full');
            const info = projectEl.querySelector<HTMLElement>('.info');

            if (frame && (img || fullImg)) {
              gsap.fromTo(
                frame,
                {
                  clipPath: 'inset(100% 0% 0% 0% round 24px)',
                  opacity: 0.35,
                },
                {
                  clipPath: 'inset(0% 0% 0% 0% round 24px)',
                  opacity: 1,
                  duration: isMobile ? 1.05 : 1.35,
                  ease: 'power4.out',
                  scrollTrigger: {
                    trigger: frame,
                    start: 'top 88%',
                    once: true,
                  },
                }
              );

              if (img) {
                gsap.fromTo(
                  img,
                  {
                    yPercent: isMobile ? -7 : -11,
                    scale: isMobile ? 1.08 : 1.14,
                  },
                  {
                    yPercent: isMobile ? 7 : 11,
                    scale: 1.02,
                    ease: 'none',
                    scrollTrigger: {
                      trigger: frame,
                      start: 'top bottom',
                      end: 'bottom top',
                      scrub: isMobile ? 0.5 : 0.8,
                    },
                  }
                );
              } else if (fullImg) {
                gsap.fromTo(
                  frame,
                  { y: isMobile ? -10 : -24 },
                  {
                    y: isMobile ? 10 : 24,
                    ease: 'none',
                    scrollTrigger: {
                      trigger: frame,
                      start: 'top bottom',
                      end: 'bottom top',
                      scrub: isMobile ? 0.5 : 0.8,
                    },
                  }
                );
              }
            }

            if (info) {
              gsap.from(info.children, {
                opacity: 0,
                y: isMobile ? 24 : 38,
                duration: 0.95,
                stagger: 0.12,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: info,
                  start: 'top 88%',
                  once: true,
                },
              });
            }
          });

          // Process cards
          gsap.from('.step', {
            opacity: 0,
            x: isMobile ? 0 : langRef.current === 'ar' ? 48 : -48,
            y: isMobile ? 24 : 0,
            duration: 0.9,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '#process .step',
              start: 'top 88%',
              once: true,
            },
          });
        }
      );

      // Headline line reveals
      document.querySelectorAll<HTMLElement>('.reveal-lines').forEach((heading) => {
        gsap.from(heading.querySelectorAll('.line > span'), {
          yPercent: 115,
          duration: 1.15,
          stagger: 0.14,
          ease: 'power4.out',
          scrollTrigger: { trigger: heading, start: 'top 86%', once: true },
        });
      });

      // Block copy & CTA reveals
      document.querySelectorAll<HTMLElement>('.reveal-block').forEach((block) => {
        gsap.from(block, {
          opacity: 0,
          y: 28,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: block, start: 'top 90%', once: true },
        });
      });

      // Stats stagger
      gsap.from('.stat', {
        opacity: 0,
        y: 42,
        duration: 0.95,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.stat', start: 'top 90%', once: true },
      });

      gsap.from('#panel', {
        opacity: 0,
        y: 40,
        duration: 1.05,
        ease: 'power3.out',
        scrollTrigger: { trigger: '#panel', start: 'top 90%', once: true },
      });
    }, rootRef);

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    return () => {
      window.removeEventListener('load', onLoad);
      ctx.revert();
      if (tickerCallback) gsap.ticker.remove(tickerCallback);
      if (lenis) {
        lenis.destroy();
        lenisRef.current = null;
      }
    };
  }, []);

  // Pause Lenis scrolling when modal or preloader is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedProject || preloaderActive) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedProject, preloaderActive]);

  // Smoothly transition process tab panel content
  const handleSelectStep = useCallback(
    (index: number) => {
      if (index === activeStep) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const bodyEl = panelBodyRef.current;
      const progressEl = progressRef.current;
      const totalSteps = Math.max(t.process.steps.length, 1);

      if (progressEl) {
        if (reduce) {
          progressEl.style.transform = `scaleX(${(index + 1) / totalSteps})`;
        } else {
          gsap.to(progressEl, {
            scaleX: (index + 1) / totalSteps,
            duration: 0.75,
            ease: 'power3.inOut',
          });
        }
      }

      if (reduce || !bodyEl) {
        setActiveStep(index);
        return;
      }

      gsap.to(bodyEl, {
        opacity: 0,
        y: 12,
        duration: 0.22,
        ease: 'power2.in',
        onComplete: () => {
          setActiveStep(index);
          gsap.fromTo(
            bodyEl,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }
          );
          const listItems = bodyEl.querySelectorAll('li');
          if (listItems.length) {
            gsap.fromTo(
              listItems,
              { opacity: 0, x: langRef.current === 'ar' ? 16 : -16 },
              { opacity: 1, x: 0, duration: 0.45, stagger: 0.07, delay: 0.06, ease: 'power3.out' }
            );
          }
        },
      });
    },
    [activeStep, t.process.steps.length]
  );

  // Smooth anchor scrolling with Lenis fallback
  const handleNavAnchor = useCallback((e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    const targetEl = document.querySelector(targetId);
    if (!targetEl) return;
    e.preventDefault();
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetEl as HTMLElement, { offset: -82 });
    } else {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const currentStep = t.process.steps[activeStep] ?? t.process.steps[0];
  const footerLocationLines = t.footer.location.split('\n');
  const footerWhatsappHref = buildWhatsAppUrl(t.studio.whatsappNumber, t.studio.whatsappMessage);

  return (
    <div ref={rootRef} className="min-h-screen bg-ink text-cream font-sans transition-colors duration-300">
      <Preloader
        onRevealStart={handleRevealStart}
        onComplete={handlePreloaderComplete}
        brandName={t.brandName}
        brandSubtitle={t.brandSubtitle}
      />
      <CustomCursor theme={theme} label={t.ui.cursorView} />

      {/* ============ NAV ============ */}
      <header id="nav" className="fixed top-0 inset-x-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-10 h-[72px] md:h-[82px] flex items-center justify-between gap-3 md:gap-8">
          <a
            href="#top"
            onClick={(e) => handleNavAnchor(e, '#top')}
            className="flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 group"
            aria-label={t.homeAria}
          >
            <svg
              className="w-8 h-8 md:w-10 md:h-10 text-gold shrink-0 transition-transform duration-300 group-hover:scale-105"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M7 33V13.5L20 5.5L33 13.5V33"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M13.5 33V18.5L20 14.5L26.5 18.5V33"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M20 5.5V33"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeOpacity="0.7"
              />
              <path
                d="M4.5 33H35.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>

            <div className="flex items-baseline gap-2.5 sm:gap-3">
              <span className="font-serif font-bold text-3xl sm:text-4xl text-gold leading-none">
                {t.brandName}
              </span>
              <span className="hidden sm:inline text-xs text-mute tracking-wide">
                {t.brandSubtitle}
              </span>
            </div>
          </a>

          <nav
            className="hidden md:flex items-center gap-7 lg:gap-10 text-base lg:text-lg font-medium text-cream/90"
            aria-label={t.navAria}
          >
            <a
              className="hover:text-gold transition-colors whitespace-nowrap shrink-0"
              href="#philosophy"
              onClick={(e) => handleNavAnchor(e, '#philosophy')}
            >
              {t.nav.philosophy}
            </a>
            <a
              className="hover:text-gold transition-colors whitespace-nowrap shrink-0"
              href="#projects"
              onClick={(e) => handleNavAnchor(e, '#projects')}
            >
              {t.nav.projects}
            </a>
            <a
              className="hover:text-gold transition-colors whitespace-nowrap shrink-0"
              href="#process"
              onClick={(e) => handleNavAnchor(e, '#process')}
            >
              {t.nav.process}
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <MagneticButton
              type="button"
              onClick={toggleLang}
              aria-label={t.ui.switchLangAria}
              title={t.ui.switchLangAria}
              className="btn-gold h-10 sm:h-11 !py-0 !px-3.5 sm:!px-4 text-xs sm:text-sm font-semibold"
            >
              <span>{t.ui.switchLangLabel}</span>
            </MagneticButton>

            <MagneticButton
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t.ui.switchToLight : t.ui.switchToDark}
              title={theme === 'dark' ? t.ui.lightTitle : t.ui.darkTitle}
              className="btn-gold w-10 h-10 sm:w-11 sm:h-11 !p-0"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              )}
            </MagneticButton>

            <MagneticButton
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold text-xs sm:text-base font-semibold !py-2 sm:!py-2.5 !px-3.5 sm:!px-6"
            >
              {t.bookConsultation}
            </MagneticButton>
          </div>
        </div>
      </header>

      <main id="top">
        {/* ============ HERO ============ */}
        <section
          id="hero"
          className="relative h-screen min-h-[640px] max-h-[1080px] w-full overflow-hidden grain ph"
        >
          <div id="hero-bg" className="absolute inset-0 w-full h-full will-change-transform">
            <video
              key={t.hero.videoUrl}
              className="w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={t.hero.posterUrl}
              aria-hidden="true"
            >
              <source src={t.hero.videoUrl} type="video/mp4" />
            </video>
          </div>

          <div className="absolute inset-0 pointer-events-none hero-scrim-v" />
          <div className="absolute inset-0 pointer-events-none hero-scrim-r" />

          <div
            id="hero-content"
            className="relative z-10 h-full max-w-7xl mx-auto px-5 md:px-10 flex flex-col justify-end pb-20 sm:pb-24 md:pb-28 will-change-transform"
          >
            <h1
              className={`font-hero font-extrabold text-cream ${
                lang === 'ar'
                  ? 'leading-[1.28] md:leading-[1.2] text-[clamp(2.35rem,7.8vw,7.2rem)]'
                  : 'leading-[1.12] md:leading-[1.06] tracking-tight text-[clamp(2.25rem,6.8vw,6.25rem)]'
              }`}
              aria-label={t.hero.ariaLabel}
            >
              <span className="line">
                <span className="font-hero font-extrabold text-cream">{t.hero.line1}</span>
              </span>
              {t.hero.line2 ? (
                <span className="line">
                  <span className="font-hero font-extrabold text-gold">{t.hero.line2}</span>
                </span>
              ) : null}
            </h1>

            <div className="mt-8 md:mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-7 md:gap-8">
              <p
                id="hero-sub"
                className="max-w-xl text-mute text-base sm:text-lg md:text-xl leading-8 sm:leading-9 opacity-0"
              >
                {t.hero.subtitle}
              </p>

              <MagneticButton
                id="hero-cta"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold self-start opacity-0"
              >
                <span>{t.hero.cta}</span>
                <svg
                  className="btn-arrow"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <path d="M19 12H5M11 6l-6 6 6 6" />
                </svg>
              </MagneticButton>
            </div>
          </div>

          <div
            className="absolute bottom-5 md:bottom-6 left-1/2 -translate-x-1/2 z-10 h-10 w-px bg-gold/40 overflow-hidden"
            aria-hidden="true"
          >
            <div id="scroll-dot" className="w-px h-4 bg-gold" />
          </div>
        </section>

        {/* ============ PHILOSOPHY ============ */}
        <section id="philosophy" className="relative py-24 md:py-44">
          <div className="max-w-7xl mx-auto px-5 md:px-10 grid md:grid-cols-12 gap-12 md:gap-14">
            <div className="md:col-span-7">
              <h2 className="font-serif text-4xl md:text-6xl leading-[1.32] mb-8 md:mb-10 reveal-lines">
                <span className="line">
                  <span>{t.philosophy.line1}</span>
                </span>
                <span className="line">
                  <span>{t.philosophy.line2}</span>
                </span>
              </h2>
              <div className="space-y-6 text-mute text-base sm:text-lg leading-9 sm:leading-10 max-w-2xl reveal-block">
                <p>{t.philosophy.p1}</p>
                <p>{t.philosophy.p2}</p>
              </div>
            </div>

            <div className="md:col-span-5 grid grid-cols-2 gap-4 sm:gap-5 content-start">
              {t.philosophy.stats.map((stat, idx) => (
                <div
                  key={`${idx}-${stat.to}`}
                  className={`hairline bg-card rounded-2xl p-5 sm:p-7 stat ${
                    stat.offset ? 'md:translate-y-10' : ''
                  }`}
                >
                  <div className="font-serif text-5xl sm:text-6xl text-gold leading-none tabular-nums">
                    <span className="count" data-to={stat.to}>
                      {formatStatNumber(0, lang)}
                    </span>
                    <span>{lang === 'ar' ? stat.suffixAr : stat.suffixEn}</span>
                  </div>
                  <p className="mt-3 sm:mt-4 text-mute text-xs sm:text-sm leading-6 sm:leading-7">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ PROJECTS ============ */}
        <section id="projects" className="relative py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-5 md:px-10">
            <div className="flex flex-col gap-5 md:gap-6 mb-14 md:mb-24">
              <h2 className="font-serif text-4xl md:text-6xl leading-[1.32] reveal-lines">
                <span className="line">
                  <span>{t.projects.heading}</span>
                </span>
              </h2>
              <p className="text-mute max-w-xl leading-8 sm:leading-9 reveal-block">
                {t.projects.lead}
              </p>
            </div>

            <div className="space-y-20 md:space-y-40">
              {t.projects.items.map((project) => {
                const projectWhatsappHref = buildWhatsAppUrl(
                  t.studio.whatsappNumber,
                  buildProjectInquiryMessage(project.title, lang, project.location)
                );

                return (
                  <article
                    key={project.id}
                    className="project grid md:grid-cols-12 gap-7 md:gap-10 items-center"
                  >
                    <button
                      type="button"
                      data-cursor="project"
                      onClick={() => setSelectedProjectId(project.id)}
                      aria-label={`${t.projects.viewAriaPrefix} ${project.title} — ${project.location}`}
                      className={`proj-frame group block w-full text-start relative overflow-hidden rounded-3xl hairline ph focus-visible:outline-2 focus-visible:outline-gold ${
                        project.fullAspect === 'natural'
                          ? 'h-auto'
                          : project.fullAspect
                          ? 'aspect-square md:max-w-[660px] md:justify-self-center'
                          : 'aspect-[4/3] md:aspect-[16/10]'
                      } ${
                        project.reverseOnDesktop
                          ? 'md:col-span-8 md:order-2 order-1'
                          : 'md:col-span-8'
                      }`}
                    >
                      <img
                        className={
                          project.fullAspect === 'natural'
                            ? 'proj-img-full w-full h-auto block transition-opacity duration-500'
                            : project.fullAspect
                            ? 'proj-img-full w-full h-full object-contain block transition-opacity duration-500'
                            : 'proj-img transition-opacity duration-500'
                        }
                        src={project.image}
                        alt={project.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                      <span
                        className="absolute inset-0 bg-ink/10 group-hover:bg-ink/0 transition-colors duration-500 pointer-events-none"
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      className={`info ${
                        project.reverseOnDesktop
                          ? 'md:col-span-4 md:order-1 order-2'
                          : 'md:col-span-4'
                      }`}
                    >
                      <p className="text-gold text-sm mb-3 md:mb-4">
                        {project.location}
                        {project.category ? ` · ${project.category}` : ''}
                      </p>
                      <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-snug mb-4 md:mb-5">
                        {project.title}
                      </h3>
                      <p className="text-mute text-base leading-8 sm:leading-9">
                        {project.description}
                      </p>
                      <div className="mt-6">
                        <MagneticButton
                          href={projectWhatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-gold text-sm !py-2.5 !px-5"
                        >
                          <span>{t.projects.inquiryCtaText}</span>
                          <svg
                            className="btn-arrow"
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            aria-hidden="true"
                          >
                            <path d="M19 12H5M11 6l-6 6 6 6" />
                          </svg>
                        </MagneticButton>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============ PROCESS ============ */}
        <section id="process" className="relative py-24 md:py-44">
          <div className="max-w-7xl mx-auto px-5 md:px-10">
            <h2 className="font-serif text-4xl md:text-6xl leading-[1.32] mb-5 md:mb-6 reveal-lines">
              <span className="line">
                <span>{t.process.heading}</span>
              </span>
            </h2>
            <p className="text-mute max-w-xl leading-8 sm:leading-9 mb-12 md:mb-16 reveal-block">
              {t.process.lead}
            </p>

            <div className="grid md:grid-cols-12 gap-6 md:gap-8">
              <div
                className="md:col-span-5 flex flex-col gap-3.5 sm:gap-4"
                role="tablist"
                aria-label={t.process.tablistAria}
              >
                {t.process.steps.map((step, i) => {
                  const selected = activeStep === i;
                  return (
                    <button
                      key={`${i}-${step.numeral}`}
                      type="button"
                      className="step hairline rounded-2xl p-5 sm:p-6 min-h-[56px] flex items-center gap-4 sm:gap-5"
                      role="tab"
                      aria-selected={selected}
                      aria-controls="panel"
                      onClick={() => handleSelectStep(i)}
                      onMouseEnter={() => {
                        if (window.matchMedia('(hover: hover)').matches && !selected) {
                          handleSelectStep(i);
                        }
                      }}
                    >
                      <span className="n font-serif text-3xl sm:text-4xl leading-none shrink-0 tabular-nums">
                        {step.numeral}
                      </span>
                      <span className="text-lg sm:text-xl font-medium leading-snug">
                        {step.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                id="panel"
                role="tabpanel"
                className="md:col-span-7 hairline bg-card rounded-3xl p-6 sm:p-8 md:p-12 min-h-[300px] sm:min-h-[320px] relative overflow-hidden"
              >
                <div
                  ref={progressRef}
                  className="absolute top-0 inset-x-0 h-px bg-gold rtl:origin-right ltr:origin-left will-change-transform"
                  style={{ transform: 'scaleX(0.3333)' }}
                />
                <div ref={panelBodyRef} id="panel-body">
                  <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl mb-5 md:mb-6 text-gold leading-snug">
                    {currentStep.title}
                  </h3>
                  <p className="text-mute text-base sm:text-lg leading-9 sm:leading-10 mb-7 md:mb-8">
                    {currentStep.description}
                  </p>
                  <ul className="space-y-3 text-cream text-base">
                    {currentStep.items.map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ CTA ============ */}
        <section id="contact" className="relative py-28 md:py-48 overflow-hidden grain">
          <div className="absolute inset-0 pointer-events-none cta-glow" />
          <div className="relative max-w-4xl mx-auto px-5 md:px-10 text-center">
            <h2 className="font-serif text-4xl sm:text-5xl md:text-7xl leading-[1.28] mb-7 md:mb-8 reveal-lines">
              <span className="line">
                <span>{t.contact.line1}</span>
              </span>
              <span className="line">
                <span>{t.contact.line2}</span>
              </span>
            </h2>
            <p className="text-mute text-base sm:text-lg leading-8 sm:leading-9 max-w-xl mx-auto mb-10 md:mb-12 reveal-block">
              {t.contact.subtitle}
            </p>
            <MagneticButton
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold text-base sm:text-lg !px-8 sm:!px-10 !py-3.5 sm:!py-4 reveal-block"
            >
              <span>{t.contact.cta}</span>
              <svg
                className="btn-arrow"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
            </MagneticButton>
          </div>
        </section>
      </main>

      {/* ============ FOOTER ============ */}
      <footer className="border-t border-gold/20 bg-ink">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-14 grid md:grid-cols-3 gap-10 text-sm">
          <div>
            <p className="font-serif text-3xl text-gold mb-3">{t.footer.brand}</p>
            <p className="text-mute leading-8">
              {footerLocationLines[0]}
              <br />
              {footerLocationLines[1]}
            </p>
          </div>
          <div className="text-mute leading-8">
            <p className="text-cream mb-2">{t.footer.contactTitle}</p>
            <a
              className="hover:text-gold transition inline-block"
              href={footerWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.footer.whatsappLabel}
            </a>
            <br />
            <a
              className="hover:text-gold transition inline-block"
              href={`mailto:${t.studio.email}`}
            >
              {t.studio.email}
            </a>
          </div>
          <div className="text-mute leading-8">
            <p className="text-cream mb-2">{t.footer.hoursTitle}</p>
            <p>
              {t.footer.hoursLine1}
              <br />
              {t.footer.hoursLine2}
            </p>
          </div>
        </div>
        <div className="border-t border-gold/10 pt-6 pb-20 sm:pb-6 px-5 text-center text-xs text-mute">
          © {new Date().getFullYear()} {t.footer.copyright}
        </div>
      </footer>

      {/* ============ FLOATING WHATSAPP BUTTON ============ */}
      <div
        className={`fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 transition-[opacity,transform] duration-500 ease-out ${
          showFloatingWhatsapp
            ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
            : 'opacity-0 translate-y-4 scale-90 pointer-events-none'
        }`}
      >
        <span
          aria-hidden="true"
          className="wa-pulse-ring absolute inset-0 rounded-full border border-gold/60 bg-gold/10 pointer-events-none"
        />
        <MagneticButton
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.ui.whatsappAria}
          title={t.ui.whatsappAria}
          tabIndex={showFloatingWhatsapp ? 0 : -1}
          className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-gold/70 bg-card/95 backdrop-blur-md text-gold hover:bg-gold hover:text-[var(--btn-hover-text)] hover:border-gold transition-colors duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.35)] flex items-center justify-center"
        >
          <svg
            className="w-6 h-6 sm:w-7 sm:h-7"
            viewBox="0 0 32 32"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M16.004 2.667C8.64 2.667 2.67 8.636 2.67 16c0 2.348.613 4.64 1.778 6.66L2.667 29.333l6.835-1.752A13.28 13.28 0 0 0 16.004 29.333c7.363 0 13.33-5.97 13.33-13.333 0-7.364-5.967-13.333-13.33-13.333Zm7.772 18.826c-.324.91-1.908 1.745-2.64 1.848-.675.095-1.529.134-2.467-.164-.568-.18-1.298-.42-2.237-.825-3.937-1.698-6.507-5.658-6.703-5.92-.196-.262-1.602-2.132-1.602-4.067 0-1.936 1.014-2.887 1.374-3.28.36-.393.785-.491 1.047-.491.262 0 .524.003.753.014.242.011.566-.092.886.676.327.786 1.113 2.717 1.211 2.914.098.196.163.426.032.688-.13.262-.196.426-.392.655-.197.23-.413.513-.589.688-.196.197-.4.41-.172.802.229.393 1.016 1.678 2.182 2.718 1.5 1.337 2.765 1.752 3.158 1.948.393.196.622.164.851-.098.23-.262.982-1.146 1.244-1.54.262-.392.524-.327.884-.196.36.13 2.29 1.08 2.683 1.277.393.196.655.294.753.458.098.164.098.95-.226 1.86Z" />
          </svg>
        </MagneticButton>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        closeLabel={t.ui.closeModalAria}
        whatsappHref={selectedProjectWhatsappHref}
        inquiryLabel={t.projects.inquiryCtaText}
      />
    </div>
  );
}
