import type { Dispatch, SetStateAction } from 'react';

interface ProjectModalProps {
  open: boolean;
  onClose: () => void;
  project: {
    title: string;
    subtitle: string;
    problem: string;
    solution: string;
    impact: string[];
    tech: string[];
  } | null;
}

export default function ProjectModal({ open, onClose, project }: ProjectModalProps) {
  if (!open || !project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
      <div className="w-full max-w-3xl space-y-6 rounded-3xl border border-white/10 bg-slate-950/95 p-8 shadow-soft">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-sky-300">Project details</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">{project.title}</h2>
            <p className="mt-1 text-sm text-slate-300">{project.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-500/50 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-sky-300 hover:text-white"
          >
            Close
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4 rounded-3xl border border-slate-700/80 bg-white/5 p-6 backdrop-blur-xl">
            <h3 className="text-lg font-semibold text-white">Problem</h3>
            <p className="text-sm leading-7 text-slate-300">{project.problem}</p>
          </div>
          <div className="space-y-4 rounded-3xl border border-slate-700/80 bg-white/5 p-6 backdrop-blur-xl">
            <h3 className="text-lg font-semibold text-white">Solution</h3>
            <p className="text-sm leading-7 text-slate-300">{project.solution}</p>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-700/80 bg-white/5 p-6 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white">Impact</h3>
          </div>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            {project.impact.map((item, index) => (
              <li key={index} className="flex gap-3">
                <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-sky-300" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-2 text-xs text-slate-300">
          {project.tech.map(tool => (
            <span key={tool} className="rounded-full border border-slate-600/80 bg-slate-900/70 px-3 py-1">{tool}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
