import { useEffect } from 'react';
import { X } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

export interface ProjectItem {
  id: string;
  location: string;
  category?: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  reverseOnDesktop?: boolean;
  fullAspect?: boolean | 'square' | 'natural';
}

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  closeLabel: string;
  whatsappHref?: string;
  inquiryLabel?: string;
}

export function ProjectModal({
  project,
  onClose,
  closeLabel,
  whatsappHref,
  inquiryLabel,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8 bg-ink/90 backdrop-blur-xl"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-card hairline rounded-3xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="absolute top-4 end-4 z-20 w-11 h-11 rounded-full bg-ink/75 border border-gold/40 text-cream hover:text-gold hover:border-gold flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div
          className={`relative w-full ph overflow-hidden ${
            project.fullAspect ? 'bg-ink/60 flex items-center justify-center' : 'aspect-[16/9]'
          }`}
        >
          <img
            src={project.image}
            alt={project.alt}
            referrerPolicy="no-referrer"
            className={
              project.fullAspect
                ? 'w-full max-h-[62vh] object-contain'
                : 'w-full h-full object-cover'
            }
          />
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-card via-card/20 to-transparent" />
        </div>

        <div className="p-6 sm:p-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="text-gold text-sm mb-2">
              {project.location}
              {project.category ? ` · ${project.category}` : ''}
            </p>
            <h3 id="project-modal-title" className="font-serif text-3xl sm:text-4xl text-cream mb-4">
              {project.title}
            </h3>
            <p className="text-mute text-base sm:text-lg leading-8 max-w-2xl">
              {project.description}
            </p>
          </div>

          {whatsappHref && inquiryLabel ? (
            <MagneticButton
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold text-sm sm:text-base !py-3 !px-6 self-start md:self-end shrink-0"
            >
              <span>{inquiryLabel}</span>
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
          ) : null}
        </div>
      </div>
    </div>
  );
}
