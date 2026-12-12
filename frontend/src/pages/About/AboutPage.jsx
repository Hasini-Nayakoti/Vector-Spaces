import { Link } from 'react-router-dom';
import { BookOpen, Code2, Cpu, GraduationCap, Target, Users } from 'lucide-react';
import SectionCard from '../../components/SectionCard';
import StatusBadge from '../../components/StatusBadge';
import { MODULES, PROJECT_META } from '../../data/modules';

const OBJECTIVES = [
  'Transform abstract linear algebra definitions into clear, interactive visual experiences.',
  'Provide a modular full-stack architecture so five team members can build independently without merge conflicts.',
  'Combine exact symbolic mathematics (SymPy) with fast numerical arrays (NumPy) behind validated REST endpoints.',
  'Highlight rigorous mathematical thinking by distinguishing numerical demonstrations from formal proofs.',
];

const LEARNING_OUTCOMES = [
  'Define vector spaces, underlying scalar fields, and verify the eight foundational axioms.',
  'Perform vector operations and visualize linear combinations in 2D and 3D Euclidean spaces.',
  'Evaluate whether a subset satisfies subspace closure properties and contains the zero vector.',
  'Determine linear independence, matrix rank, basis sets, and space dimension systematically.',
];

const CONCEPTS_COVERED = [
  'Vectors & Scalar Fields (R, C)',
  'Eight Vector Space Axioms',
  'Closure & Counterexamples',
  'Linear Combinations & Span',
  'Subspaces & Zero Vector Condition',
  'Linear Independence & Gaussian Elimination',
  'Matrix Rank & Pivot Columns',
  'Basis Construction & Dimension',
];

const TECH_STACK = [
  { layer: 'Frontend UI', items: 'React.js, Vite, Tailwind CSS, React Router DOM, Lucide React' },
  { layer: 'Visualization & API Client', items: 'Plotly.js (2D & 3D interactive vector plots), Axios' },
  { layer: 'Backend Framework', items: 'Python, FastAPI, Pydantic, Uvicorn' },
  { layer: 'Math & Symbolic Engine', items: 'NumPy (numerical arrays), SymPy (exact rational expressions)' },
];

export default function AboutPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
            <GraduationCap className="h-3.5 w-3.5" />
            {PROJECT_META.subject}
          </span>
          <h1 className="mt-2.5 text-2xl sm:text-3xl font-bold tracking-tight text-white">
            About {PROJECT_META.title}
          </h1>
          <p className="mt-1 text-sm sm:text-base text-slate-400">{PROJECT_META.topic}</p>
        </div>

        <Link
          to="/vector-spaces"
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-500"
        >
          Explore Module 1
        </Link>
      </div>

      {/* Team Members */}
      <SectionCard
        title="Team Members & Module Ownership"
        subtitle="Five-member collaborative engineering mathematics project"
        badge={
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400">
            <Users className="h-3.5 w-3.5" /> Project Team
          </span>
        }
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {MODULES.map((mod) => (
            <Link
              key={mod.id}
              to={mod.path}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-950/60 p-4 transition hover:border-slate-700"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                  Member {mod.order}
                </p>
                <h3 className="mt-1 text-base font-bold text-white">{mod.owner}</h3>
                <p className="mt-0.5 text-sm text-slate-300">{mod.title}</p>
              </div>
              <div className="mt-3">
                <StatusBadge status={mod.status} />
              </div>
            </Link>
          ))}
        </div>
      </SectionCard>

      {/* Objectives & Learning Outcomes */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SectionCard
          title="Project Objectives"
          badge={
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400">
              <Target className="h-3.5 w-3.5" /> Goals
            </span>
          }
        >
          <ul className="space-y-3 text-sm text-slate-300">
            {OBJECTIVES.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-xl border border-slate-800/80 bg-slate-950/50 p-3"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard
          title="Learning Outcomes"
          badge={
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-violet-400">
              <BookOpen className="h-3.5 w-3.5" /> Outcomes
            </span>
          }
        >
          <ul className="space-y-3 text-sm text-slate-300">
            {LEARNING_OUTCOMES.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-xl border border-slate-800/80 bg-slate-950/50 p-3"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>

      {/* Technologies & Mathematical Concepts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SectionCard
          title="Technologies Used"
          badge={
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400">
              <Code2 className="h-3.5 w-3.5" /> Stack
            </span>
          }
        >
          <div className="space-y-3">
            {TECH_STACK.map((row) => (
              <div
                key={row.layer}
                className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-300">
                  {row.layer}
                </p>
                <p className="mt-1 text-sm text-slate-300">{row.items}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Mathematical Concepts Covered"
          badge={
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-violet-400">
              <Cpu className="h-3.5 w-3.5" /> Curriculum
            </span>
          }
        >
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {CONCEPTS_COVERED.map((concept) => (
              <div
                key={concept}
                className="rounded-xl border border-slate-800 bg-slate-950/60 px-3.5 py-3 text-sm text-slate-200"
              >
                {concept}
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
