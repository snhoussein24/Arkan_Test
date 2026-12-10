import { useEffect } from 'react';
import { X } from 'lucide-react';

export interface ProjectItem {
  id: string;
  location: string;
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
}

export function ProjectModal({ project, onClose, closeLabel }: ProjectModalProps) {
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
        className="relative w-full max-w-5xl bg-card hairline rounded-3xl overflow-hidden shadow-2xl"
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
                ? 'w-full max-h-[68vh] object-contain'
                : 'w-full h-full object-cover'
            }
          />
          <div
            className="absolute inset-0 pointer-events-none bg-gradient-to-t from-card via-card/20 to-transparent"
          />
        </div>

        <div className="p-6 sm:p-10">
          <p className="text-gold text-sm mb-2">{project.location}</p>
          <h3 id="project-modal-title" className="font-serif text-3xl sm:text-4xl text-cream mb-4">
            {project.title}
          </h3>
          <p className="text-mute text-base sm:text-lg leading-8 max-w-2xl">
            {project.description}
          </p>
        </div>
      </div>
    </div>
  );
}
