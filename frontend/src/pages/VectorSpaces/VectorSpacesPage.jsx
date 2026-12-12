import { useCallback, useEffect, useState } from 'react';
import { Compass } from 'lucide-react';
import StatusBadge from '../../components/StatusBadge';
import { getApiErrorMessage, vectorSpacesApi } from '../../services/api';
import AxiomExplorerSection from './components/AxiomExplorerSection';
import AxiomsSection from './components/AxiomsSection';
import ExamplesSection from './components/ExamplesSection';
import IntroSection from './components/IntroSection';
import LearningSummarySection from './components/LearningSummarySection';

const SECTION_ANCHORS = [
  { id: 'intro', label: 'A. Introduction' },
  { id: 'axioms', label: 'B. 8 Axioms' },
  { id: 'explorer', label: 'C. Axiom Explorer' },
  { id: 'examples', label: 'D. Examples & Non-Examples' },
  { id: 'summary', label: 'E. Summary & Quiz' },
];

export default function VectorSpacesPage() {
  const [examplesData, setExamplesData] = useState({
    interactive_presets: [],
    conceptual_examples: [],
  });
  const [loadingExamples, setLoadingExamples] = useState(true);
  const [examplesError, setExamplesError] = useState('');

  const loadExamples = useCallback(async () => {
    setLoadingExamples(true);
    setExamplesError('');
    try {
      const data = await vectorSpacesApi.getExamples();
      setExamplesData(data);
    } catch (err) {
      setExamplesError(getApiErrorMessage(err));
    } finally {
      setLoadingExamples(false);
    }
  }, []);

  useEffect(() => {
    loadExamples();
  }, [loadExamples]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900 via-slate-900 to-blue-950/50 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 text-xs font-semibold text-blue-300">
              <Compass className="h-3.5 w-3.5" /> Member 1 • Srinandan
            </span>
            <StatusBadge status="available" />
          </div>
        </div>

        <h1 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Vector Spaces
        </h1>
        <p className="mt-1.5 max-w-3xl text-sm sm:text-base text-slate-300">
          Master the definition of a vector space over a field, explore all eight axioms
          interactively in R² and R³, and analyze classic examples and counterexamples.
        </p>

        {/* Quick Section Jump Bar */}
        <div className="mt-4 flex flex-wrap gap-2">
          {SECTION_ANCHORS.map((anchor) => (
            <a
              key={anchor.id}
              href={`#${anchor.id}`}
              className="rounded-lg border border-slate-700/80 bg-slate-950/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-blue-500/50 hover:text-white"
            >
              {anchor.label}
            </a>
          ))}
        </div>
      </div>

      <IntroSection />
      <AxiomsSection />
      <AxiomExplorerSection
        presets={examplesData.interactive_presets}
        presetsLoading={loadingExamples}
        presetsError={examplesError}
      />
      <ExamplesSection
        examples={examplesData.conceptual_examples}
        loading={loadingExamples}
        error={examplesError}
        onRetry={loadExamples}
      />
      <LearningSummarySection />
    </div>
  );
}
