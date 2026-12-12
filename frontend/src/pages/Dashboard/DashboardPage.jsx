import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Box,
  Compass,
  GitBranch,
  Layers,
  MoveUpRight,
  PlayCircle,
  Sparkles,
} from 'lucide-react';
import SectionCard from '../../components/SectionCard';
import StatusBadge from '../../components/StatusBadge';
import { MODULES, PROJECT_META } from '../../data/modules';

const MODULE_ICONS = {
  Compass,
  MoveUpRight,
  Layers,
  GitBranch,
  Box,
};

const QUICK_START_STEPS = [
  {
    step: '01',
    title: 'Start with Vector Spaces',
    detail:
      'Review what vectors, fields, and vector spaces are, then read through the 8 axioms that define every linear structure.',
  },
  {
    step: '02',
    title: 'Experiment in the Axiom Explorer',
    detail:
      'Enter custom R² or R³ vectors and scalars, or load built-in presets, to compute exact operations via FastAPI and inspect live Plotly graphs.',
  },
  {
    step: '03',
    title: 'Compare Examples & Non-Examples',
    detail:
      'See why lines through the origin and polynomials form vector spaces while shifted lines and the first quadrant fail closure.',
  },
  {
    step: '04',
    title: 'Check Your Understanding',
    detail:
      'Complete the built-in knowledge check quiz at the end of Module 1 and preview the upcoming Modules 2–5.',
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900/95 to-indigo-950/60 p-6 sm:p-8 shadow-xl shadow-black/30">
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-blue-500/10 blur-2xl" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{PROJECT_META.topic}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {PROJECT_META.title}
            </h1>
            <p className="text-base sm:text-lg font-medium text-blue-200/90">
              {PROJECT_META.subtitle}
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              An interactive engineering mathematics dashboard designed to bridge abstract linear
              algebra definitions with live numerical computation, exact symbolic expressions, and
              geometric 2D/3D visualizations.
            </p>
          </div>

          <div className="flex shrink-0 flex-col sm:flex-row lg:flex-col gap-3">
            <Link
              to="/vector-spaces"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/50 transition hover:from-blue-500 hover:to-violet-500"
            >
              <PlayCircle className="h-4 w-4" />
              Launch Module 1: Vector Spaces
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
            >
              <BookOpen className="h-4 w-4" />
              About Project & Team
            </Link>
          </div>
        </div>
      </section>

      {/* Five Module Cards */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-slate-100">
              Project Learning Modules
            </h2>
            <p className="text-sm text-slate-400">
              Five modular sections mapped to our five-member engineering mathematics team.
            </p>
          </div>
          <span className="text-xs text-slate-400">1 Available • 4 Under Development</span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {MODULES.map((mod) => {
            const Icon = MODULE_ICONS[mod.iconName] || Compass;
            const isAvailable = mod.status === 'available';

            return (
              <div
                key={mod.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-all ${
                  isAvailable
                    ? 'border-blue-500/40 bg-slate-900/85 shadow-lg shadow-blue-950/25 hover:border-blue-400/60'
                    : 'border-slate-800/90 bg-slate-900/60 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                        isAvailable
                          ? 'border-blue-500/30 bg-blue-500/15 text-blue-300'
                          : 'border-slate-700 bg-slate-800/80 text-slate-400'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <StatusBadge status={mod.status} />
                  </div>

                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Module {mod.order} • Owner: {mod.owner}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-white">{mod.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {mod.shortDescription}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-800/80">
                  <Link
                    to={mod.path}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                      isAvailable
                        ? 'bg-blue-600 text-white hover:bg-blue-500'
                        : 'border border-slate-700 bg-slate-950/60 text-slate-300 hover:border-slate-600 hover:bg-slate-800'
                    }`}
                  >
                    <span>{isAvailable ? 'Open Module' : 'View Module Plan'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Visual Learning Roadmap */}
      <SectionCard
        title="Visual Learning Roadmap"
        subtitle="How the five topics connect from foundational axioms to basis and dimension"
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
          {MODULES.map((mod, index) => {
            const isAvailable = mod.status === 'available';
            return (
              <div key={mod.id} className="relative flex flex-col">
                <Link
                  to={mod.path}
                  className={`flex h-full flex-col justify-between rounded-xl border p-4 transition ${
                    isAvailable
                      ? 'border-blue-500/40 bg-blue-950/25 hover:border-blue-400/60'
                      : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span
                        className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                          isAvailable
                            ? 'bg-blue-500 text-white'
                            : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        {mod.order}
                      </span>
                      <span className="text-[11px] font-medium text-slate-400">{mod.owner}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-slate-100">{mod.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {mod.roadmapRole}
                    </p>
                  </div>
                  <div className="mt-3 text-xs font-medium text-blue-400">
                    {isAvailable ? 'Explore now →' : 'Planned →'}
                  </div>
                </Link>

                {index < MODULES.length - 1 && (
                  <div
                    className="hidden md:flex absolute -right-3 top-1/2 z-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-700 bg-slate-900 p-1 text-slate-400"
                    aria-hidden="true"
                  >
                    <ArrowRight className="h-3 w-3" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </SectionCard>

      {/* Quick-Start Guide */}
      <SectionCard
        title="Quick-Start Guide"
        subtitle="Follow these steps during a study session or live classroom demonstration"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {QUICK_START_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-slate-800/90 bg-slate-950/60 p-4"
            >
              <span className="inline-block rounded-lg border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 font-mono text-xs font-semibold text-violet-300">
                STEP {item.step}
              </span>
              <h3 className="mt-2.5 text-sm font-semibold text-slate-100">{item.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.detail}</p>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
