import { BookMarked } from 'lucide-react';
import SectionCard from '../../../components/SectionCard';
import { EIGHT_AXIOMS } from '../vectorSpacesData';

export default function AxiomsSection() {
  return (
    <SectionCard
      id="axioms"
      title="B. The Eight Vector Space Axioms"
      subtitle="Every vector space (V, +, ·) over a field F satisfies these eight algebraic rules"
      badge={
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-violet-400">
          <BookMarked className="h-3.5 w-3.5" /> Formal Axiomatic Structure
        </span>
      }
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {EIGHT_AXIOMS.map((axiom) => (
          <article
            key={axiom.number}
            className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-950/65 p-4 transition hover:border-slate-700"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-lg border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-blue-300">
                  Axiom {axiom.number}
                </span>
              </div>

              <h3 className="mt-2.5 text-base font-semibold text-white">{axiom.name}</h3>
              <p className="mt-1.5 text-sm text-slate-300">{axiom.simpleExplanation}</p>

              <div className="mt-3 rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-2 font-mono text-xs sm:text-sm text-violet-300">
                {axiom.expression}
              </div>
            </div>

            <div className="mt-3 space-y-2 border-t border-slate-800/80 pt-3 text-xs">
              <p className="text-slate-300">
                <span className="font-semibold text-blue-300">Example: </span>
                {axiom.example}
              </p>
              <p className="text-slate-400">
                <span className="font-semibold text-slate-300">What it means: </span>
                {axiom.meaning}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-3 text-xs text-slate-400">
        <span className="font-semibold text-slate-300">Note on scalar laws: </span>
        Standard textbook formulations also pair these with scalar associativity{' '}
        <code className="text-slate-200">c(du) = (cd)u</code> and scalar identity{' '}
        <code className="text-slate-200">1·u = u</code>, which hold naturally over{' '}
        <code className="text-slate-200">R</code>.
      </div>
    </SectionCard>
  );
}
