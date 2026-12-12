import { Cpu, Layers3, Sparkles } from 'lucide-react';
import SectionCard from '../../../components/SectionCard';
import { ENGINEERING_APPLICATIONS, INTRO_CONCEPTS } from '../vectorSpacesData';

export default function IntroSection() {
  return (
    <SectionCard
      id="intro"
      title="A. Introduction to Vector Spaces"
      subtitle="Core definitions of vectors, fields, vector spaces, and why engineers rely on them"
      badge={
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400">
          <Sparkles className="h-3.5 w-3.5" /> Conceptual Foundation
        </span>
      }
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {INTRO_CONCEPTS.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-950/60 p-4"
          >
            <div>
              <h3 className="text-base font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.summary}</p>
            </div>
            <div className="mt-3 rounded-lg border border-blue-500/20 bg-blue-500/5 px-3 py-2 text-xs text-blue-200/90">
              {item.example}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950/70 p-4 sm:p-5">
        <div className="mb-3 flex items-center gap-2">
          <Cpu className="h-4 w-4 text-violet-400" />
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
            Why Vector Spaces Are Important in Engineering
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {ENGINEERING_APPLICATIONS.map((app) => (
            <div
              key={app.domain}
              className="flex items-start gap-2.5 rounded-lg border border-slate-800/80 bg-slate-900/60 p-3"
            >
              <Layers3 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
              <div>
                <p className="text-sm font-medium text-slate-100">{app.domain}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-400">{app.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  );
}
