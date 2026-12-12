import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Construction, User } from 'lucide-react';
import SectionCard from './SectionCard';
import StatusBadge from './StatusBadge';

/**
 * Shared placeholder layout for Modules 2-5 while their owners implement them independently.
 */
export default function ModulePlaceholder({ module }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2.5">
            <span className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-1 text-xs font-semibold text-indigo-300">
              Member {module.order} Module
            </span>
            <StatusBadge status={module.status} />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-100">
            {module.title}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm sm:text-base text-slate-400">
            {module.shortDescription}
          </p>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
      </div>

      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/15 text-amber-300">
            <Construction className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h2 className="text-base sm:text-lg font-semibold text-amber-200">
              Module Under Development
            </h2>
            <p className="text-sm text-amber-100/80">
              This route and shared layout are prepared for independent development. Mathematical
              computations and interactive visualizations for this module will be implemented by its
              assigned owner in the next phase.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <SectionCard
          title="Module Ownership"
          subtitle="Assigned team member and integration scope"
          className="lg:col-span-1"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-300">
                <User className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">Assigned Owner</p>
                <p className="text-base font-semibold text-slate-100">{module.owner}</p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-sm text-slate-300">
              <p className="font-medium text-slate-200 mb-1">Role in Learning Roadmap</p>
              <p className="text-slate-400">{module.roadmapRole}</p>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          title="Planned Content & Capabilities"
          subtitle="Topics scheduled for implementation in this module"
          className="lg:col-span-2"
        >
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {module.plannedTopics.map((topic) => (
              <li
                key={topic}
                className="flex items-start gap-2.5 rounded-xl border border-slate-800/90 bg-slate-950/50 p-3.5 text-sm text-slate-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span>{topic}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/40 px-4 py-3 text-xs text-slate-400">
            <span>Meanwhile, explore the completed Module 1 interactive lessons.</span>
            <Link
              to="/vector-spaces"
              className="font-medium text-blue-400 hover:text-blue-300 transition"
            >
              Open Vector Spaces Module &rarr;
            </Link>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
