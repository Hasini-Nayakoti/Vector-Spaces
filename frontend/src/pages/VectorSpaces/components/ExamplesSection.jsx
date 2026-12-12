import { useMemo } from 'react';
import { CheckCircle2, RefreshCw, XCircle } from 'lucide-react';
import PlotlyChart from '../../../components/PlotlyChart';
import SectionCard from '../../../components/SectionCard';

export default function ExamplesSection({
  examples = [],
  loading,
  error,
  onRetry,
}) {
  // Visual comparison in R^2: Line through origin vs Shifted line vs First Quadrant boundary
  const comparisonData = useMemo(
    () => [
      {
        type: 'scatter',
        mode: 'lines',
        name: 'y = 2x (Vector Space)',
        x: [-3, 3],
        y: [-6, 6],
        line: { color: '#10b981', width: 3 },
      },
      {
        type: 'scatter',
        mode: 'lines',
        name: 'y = 2x + 1 (Non-Example)',
        x: [-3, 3],
        y: [-5, 7],
        line: { color: '#f43f5e', width: 3, dash: 'dash' },
      },
      {
        type: 'scatter',
        mode: 'markers+text',
        name: 'Origin (0, 0)',
        x: [0],
        y: [0],
        text: ['(0, 0)'],
        textposition: 'bottom right',
        marker: { color: '#38bdf8', size: 10 },
      },
    ],
    []
  );

  const comparisonLayout = useMemo(
    () => ({
      title: {
        text: 'Why Origin Matters: y = 2x vs. y = 2x + 1 in R²',
        font: { size: 14, color: '#e2e8f0' },
      },
      xaxis: { title: 'x', range: [-3.5, 3.5], gridcolor: '#1e293b', zerolinecolor: '#475569' },
      yaxis: { title: 'y', range: [-6, 7], gridcolor: '#1e293b', zerolinecolor: '#475569' },
      legend: { orientation: 'h', y: -0.22 },
    }),
    []
  );

  return (
    <SectionCard
      id="examples"
      title="D. Examples & Non-Examples of Vector Spaces"
      subtitle="Understanding why some sets succeed while others fail closure or the zero-vector requirement"
    >
      {error && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs text-amber-200">
          <span>Unable to load examples from backend: {error}</span>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-500/15 px-3 py-1.5 font-medium text-amber-100 hover:bg-amber-500/25"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Retry
            </button>
          )}
        </div>
      )}

      {loading ? (
        <p className="text-sm text-slate-400">Loading examples from backend...</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {examples.map((item) => (
            <article
              key={item.id}
              className={`rounded-xl border p-4 ${
                item.is_vector_space
                  ? 'border-emerald-500/30 bg-emerald-950/15'
                  : 'border-rose-500/30 bg-rose-950/15'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                {item.is_vector_space ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Vector Space
                  </span>
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-rose-500/35 bg-rose-500/15 px-2.5 py-0.5 text-xs font-medium text-rose-300">
                    <XCircle className="h-3.5 w-3.5" /> Non-Example
                  </span>
                )}
              </div>

              <div className="mt-2.5 rounded-lg border border-slate-800 bg-slate-950/75 px-3 py-1.5 font-mono text-xs text-slate-200">
                {item.notation}
              </div>

              <p className="mt-2.5 text-sm text-slate-300">{item.summary}</p>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                <span className="font-semibold text-slate-200">Why: </span>
                {item.reason}
              </p>
              <p className="mt-2 rounded-lg bg-slate-950/60 px-2.5 py-1.5 font-mono text-xs text-slate-300">
                {item.key_test}
              </p>
            </article>
          ))}
        </div>
      )}

      <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950/70 p-3">
        <PlotlyChart data={comparisonData} layout={comparisonLayout} className="h-72 w-full" />
      </div>
    </SectionCard>
  );
}
