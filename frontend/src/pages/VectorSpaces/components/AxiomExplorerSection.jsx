import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  Loader2,
  Scale,
  Sliders,
} from 'lucide-react';
import PlotlyChart from '../../../components/PlotlyChart';
import SectionCard from '../../../components/SectionCard';
import { getApiErrorMessage, vectorSpacesApi } from '../../../services/api';

function buildPlotData(dimension, u, v, activeResult) {
  const resultVec = activeResult?.result;
  const op = activeResult?.operation;

  if (dimension === 2) {
    const traces = [
      {
        type: 'scatter',
        mode: 'lines+markers+text',
        name: 'u',
        x: [0, u[0]],
        y: [0, u[1]],
        text: ['', `u(${u[0]}, ${u[1]})`],
        textposition: 'top right',
        line: { color: '#3b82f6', width: 3 },
        marker: { size: [4, 9], color: '#3b82f6' },
      },
      {
        type: 'scatter',
        mode: 'lines+markers+text',
        name: 'v',
        x: [0, v[0]],
        y: [0, v[1]],
        text: ['', `v(${v[0]}, ${v[1]})`],
        textposition: 'bottom right',
        line: { color: '#a855f7', width: 3 },
        marker: { size: [4, 9], color: '#a855f7' },
      },
    ];

    if (resultVec && resultVec.length === 2) {
      if (op === 'vector_addition') {
        // Dashed parallelogram completion lines for geometric intuition
        traces.push({
          type: 'scatter',
          mode: 'lines',
          name: 'Tip-to-tail guide',
          x: [u[0], resultVec[0], v[0]],
          y: [u[1], resultVec[1], v[1]],
          line: { color: '#64748b', width: 1.5, dash: 'dot' },
          showlegend: false,
          hoverinfo: 'skip',
        });
      }

      traces.push({
        type: 'scatter',
        mode: 'lines+markers+text',
        name: 'Result',
        x: [0, resultVec[0]],
        y: [0, resultVec[1]],
        text: ['', `Result(${resultVec[0]}, ${resultVec[1]})`],
        textposition: 'top left',
        line: { color: '#10b981', width: 4 },
        marker: { size: [5, 11], color: '#10b981', symbol: 'diamond' },
      });
    }

    return traces;
  }

  // 3D Scatter plot for R^3
  const traces3d = [
    {
      type: 'scatter3d',
      mode: 'lines+markers',
      name: `u (${u.join(', ')})`,
      x: [0, u[0]],
      y: [0, u[1]],
      z: [0, u[2]],
      line: { color: '#3b82f6', width: 5 },
      marker: { size: [3, 6], color: '#3b82f6' },
    },
    {
      type: 'scatter3d',
      mode: 'lines+markers',
      name: `v (${v.join(', ')})`,
      x: [0, v[0]],
      y: [0, v[1]],
      z: [0, v[2]],
      line: { color: '#a855f7', width: 5 },
      marker: { size: [3, 6], color: '#a855f7' },
    },
  ];

  if (resultVec && resultVec.length === 3) {
    traces3d.push({
      type: 'scatter3d',
      mode: 'lines+markers',
      name: `Result (${resultVec.join(', ')})`,
      x: [0, resultVec[0]],
      y: [0, resultVec[1]],
      z: [0, resultVec[2]],
      line: { color: '#10b981', width: 6 },
      marker: { size: [3, 7], color: '#10b981' },
    });
  }

  return traces3d;
}

export default function AxiomExplorerSection({ presets = [], presetsLoading, presetsError }) {
  const [dimension, setDimension] = useState(2);
  const [uInputs, setUInputs] = useState(['2', '1', '0']);
  const [vInputs, setVInputs] = useState(['1', '3', '0']);
  const [scalarA, setScalarA] = useState('2');
  const [scalarB, setScalarB] = useState('1');

  const [loadingOp, setLoadingOp] = useState(null);
  const [apiError, setApiError] = useState('');
  const [validationError, setValidationError] = useState('');
  const [response, setResponse] = useState(null);

  const parsedU = useMemo(
    () => uInputs.slice(0, dimension).map((val) => Number(val)),
    [uInputs, dimension]
  );
  const parsedV = useMemo(
    () => vInputs.slice(0, dimension).map((val) => Number(val)),
    [vInputs, dimension]
  );

  const handleDimensionChange = (nextDim) => {
    setDimension(nextDim);
    setValidationError('');
    setApiError('');
    setResponse(null);
    if (nextDim === 3 && uInputs[2] === '0' && vInputs[2] === '0') {
      setUInputs([uInputs[0], uInputs[1], '2']);
      setVInputs([vInputs[0], vInputs[1], '-1']);
    }
  };

  const applyPreset = (preset) => {
    setDimension(preset.dimension);
    setUInputs([
      String(preset.u[0] ?? 0),
      String(preset.u[1] ?? 0),
      String(preset.u[2] ?? 0),
    ]);
    setVInputs([
      String(preset.v[0] ?? 0),
      String(preset.v[1] ?? 0),
      String(preset.v[2] ?? 0),
    ]);
    setScalarA(String(preset.a));
    setScalarB(String(preset.b));
    setValidationError('');
    setApiError('');
    setResponse(null);
  };

  const validateNumbers = (needScalars = 'none') => {
    for (let i = 0; i < dimension; i += 1) {
      if (uInputs[i].trim() === '' || !Number.isFinite(Number(uInputs[i]))) {
        return `Please enter a valid finite number for u[${i + 1}].`;
      }
      if (
        needScalars !== 'scalar-only' &&
        (vInputs[i].trim() === '' || !Number.isFinite(Number(vInputs[i])))
      ) {
        return `Please enter a valid finite number for v[${i + 1}].`;
      }
    }
    if (needScalars === 'scalar-only' || needScalars === 'both') {
      if (scalarA.trim() === '' || !Number.isFinite(Number(scalarA))) {
        return 'Please enter a valid finite number for scalar a (c).';
      }
    }
    if (needScalars === 'both') {
      if (scalarB.trim() === '' || !Number.isFinite(Number(scalarB))) {
        return 'Please enter a valid finite number for scalar b.';
      }
    }
    return '';
  };

  const runOperation = async (mode) => {
    const needScalars =
      mode === 'scalar' ? 'scalar-only' : mode === 'linear' ? 'both' : 'none';
    const localError = validateNumbers(needScalars);
    if (localError) {
      setValidationError(localError);
      return;
    }

    setValidationError('');
    setApiError('');
    setLoadingOp(mode);

    try {
      let data;
      if (mode === 'add') {
        data = await vectorSpacesApi.add(parsedU, parsedV);
      } else if (mode === 'scalar') {
        data = await vectorSpacesApi.scalarMultiply(Number(scalarA), parsedU);
      } else {
        data = await vectorSpacesApi.linearCombination(
          Number(scalarA),
          parsedU,
          Number(scalarB),
          parsedV
        );
      }
      setResponse(data);
    } catch (err) {
      setApiError(getApiErrorMessage(err));
    } finally {
      setLoadingOp(null);
    }
  };

  const safeU = parsedU.map((n) => (Number.isFinite(n) ? n : 0));
  const safeV = parsedV.map((n) => (Number.isFinite(n) ? n : 0));

  const plotData = useMemo(
    () => buildPlotData(dimension, safeU, safeV, response),
    [dimension, safeU, safeV, response]
  );

  const plotLayout = useMemo(() => {
    if (dimension === 2) {
      return {
        title: { text: 'Interactive Vector Visualization (R²)', font: { size: 14, color: '#e2e8f0' } },
        xaxis: {
          title: 'x₁',
          zeroline: true,
          zerolinecolor: '#475569',
          gridcolor: '#1e293b',
        },
        yaxis: {
          title: 'x₂',
          zeroline: true,
          zerolinecolor: '#475569',
          gridcolor: '#1e293b',
          scaleanchor: 'x',
          scaleratio: 1,
        },
        legend: { orientation: 'h', y: -0.2 },
      };
    }

    return {
      title: { text: 'Interactive Vector Visualization (R³)', font: { size: 14, color: '#e2e8f0' } },
      margin: { l: 0, r: 0, t: 36, b: 0 },
      scene: {
        bgcolor: 'rgba(15, 23, 42, 0.55)',
        xaxis: { title: 'x₁', gridcolor: '#334155', zerolinecolor: '#64748b' },
        yaxis: { title: 'x₂', gridcolor: '#334155', zerolinecolor: '#64748b' },
        zaxis: { title: 'x₃', gridcolor: '#334155', zerolinecolor: '#64748b' },
      },
      legend: { orientation: 'h', y: 0 },
    };
  }, [dimension]);

  const coordLabels = dimension === 2 ? ['x₁', 'x₂'] : ['x₁', 'x₂', 'x₃'];

  return (
    <SectionCard
      id="explorer"
      title="C. Interactive Axiom Explorer"
      subtitle="Experiment with R² and R³ vectors via the FastAPI NumPy/SymPy backend"
      badge={
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400">
          <Sliders className="h-3.5 w-3.5" /> Live Computation & Geometry
        </span>
      }
      action={
        <div className="inline-flex rounded-xl border border-slate-700 bg-slate-950 p-1">
          {[2, 3].map((dim) => (
            <button
              key={dim}
              type="button"
              onClick={() => handleDimensionChange(dim)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                dimension === dim
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              R^{dim} ({dim}D)
            </button>
          ))}
        </div>
      }
    >
      {/* Important Mathematical Requirement Callout */}
      <div className="mb-6 rounded-xl border border-violet-500/35 bg-violet-500/10 p-4">
        <div className="flex items-start gap-3">
          <Scale className="mt-0.5 h-5 w-5 shrink-0 text-violet-300" />
          <div className="space-y-1 text-xs sm:text-sm">
            <p className="font-semibold text-violet-200">
              Numerical Illustration vs. Mathematical Proof
            </p>
            <p className="text-violet-100/85 leading-relaxed">
              Testing specific numbers below <strong>demonstrates</strong> how an axiom works on
              chosen vectors, but checking a few numerical examples{' '}
              <strong>never proves</strong> that an arbitrary set is a vector space. A rigorous
              mathematical proof must verify all axioms for <em>every</em> allowed element and
              scalar. (Conversely, finding just <em>one</em> failing numerical counterexample is
              enough to disprove a candidate set.)
            </p>
          </div>
        </div>
      </div>

      {/* Built-in Presets */}
      <div className="mb-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Built-In Vector Space Presets
        </p>
        {presetsLoading ? (
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Loader2 className="h-3.5 w-3.5 animate-spin" /> Loading presets from backend...
          </div>
        ) : presetsError ? (
          <p className="text-xs text-amber-300">
            Could not load backend presets ({presetsError}). You can still type custom vectors
            below.
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {presets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset)}
                title={preset.description}
                className="rounded-lg border border-slate-700 bg-slate-950/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-blue-500/50 hover:bg-slate-800"
              >
                {preset.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Controls Column */}
        <div className="space-y-4 lg:col-span-5">
          {/* Vector u */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/65 p-4">
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-blue-300">
              Vector u ∈ R^{dimension}
            </label>
            <div className={`grid gap-2.5 ${dimension === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
              {coordLabels.map((label, idx) => (
                <div key={`u-${label}`}>
                  <span className="mb-1 block text-[11px] text-slate-400">{label}</span>
                  <input
                    type="number"
                    step="any"
                    value={uInputs[idx]}
                    onChange={(e) => {
                      const next = [...uInputs];
                      next[idx] = e.target.value;
                      setUInputs(next);
                    }}
                    aria-label={`u ${label}`}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 font-mono text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Vector v */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/65 p-4">
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-violet-300">
              Vector v ∈ R^{dimension}
            </label>
            <div className={`grid gap-2.5 ${dimension === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
              {coordLabels.map((label, idx) => (
                <div key={`v-${label}`}>
                  <span className="mb-1 block text-[11px] text-slate-400">{label}</span>
                  <input
                    type="number"
                    step="any"
                    value={vInputs[idx]}
                    onChange={(e) => {
                      const next = [...vInputs];
                      next[idx] = e.target.value;
                      setVInputs(next);
                    }}
                    aria-label={`v ${label}`}
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 font-mono text-sm text-white focus:border-violet-500 focus:outline-none"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Scalars */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/65 p-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
              Scalars (from Field R)
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="mb-1 block text-[11px] text-slate-400">
                  Scalar a / c (scales u)
                </span>
                <input
                  type="number"
                  step="any"
                  value={scalarA}
                  onChange={(e) => setScalarA(e.target.value)}
                  aria-label="Scalar a"
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 font-mono text-sm text-white focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <span className="mb-1 block text-[11px] text-slate-400">
                  Scalar b (scales v)
                </span>
                <input
                  type="number"
                  step="any"
                  value={scalarB}
                  onChange={(e) => setScalarB(e.target.value)}
                  aria-label="Scalar b"
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 font-mono text-sm text-white focus:border-violet-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Operation Buttons */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
            <button
              type="button"
              onClick={() => runOperation('add')}
              disabled={loadingOp !== null}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60"
            >
              {loadingOp === 'add' ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Calculator className="h-4 w-4" />
              )}
              Compute Vector Addition (u + v)
            </button>

            <button
              type="button"
              onClick={() => runOperation('scalar')}
              disabled={loadingOp !== null}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-500/40 bg-blue-500/15 px-4 py-2.5 text-sm font-semibold text-blue-200 transition hover:bg-blue-500/25 disabled:opacity-60"
            >
              {loadingOp === 'scalar' ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Calculator className="h-4 w-4" />
              )}
              Compute Scalar Multiplication (a · u)
            </button>

            <button
              type="button"
              onClick={() => runOperation('linear')}
              disabled={loadingOp !== null}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-violet-500/40 bg-violet-500/15 px-4 py-2.5 text-sm font-semibold text-violet-200 transition hover:bg-violet-500/25 disabled:opacity-60"
            >
              {loadingOp === 'linear' ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Calculator className="h-4 w-4" />
              )}
              Compute Linear Combination (a·u + b·v)
            </button>
          </div>

          {(validationError || apiError) && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3.5 text-xs text-rose-200"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>{validationError || apiError}</span>
            </div>
          )}
        </div>

        {/* Plot & Results Column */}
        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-3">
            <PlotlyChart data={plotData} layout={plotLayout} className="h-80 w-full" />
          </div>

          {response ? (
            <div className="rounded-xl border border-emerald-500/30 bg-slate-950/80 p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  {response.property_illustrated}
                </span>
                <span className="rounded-md border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-xs text-slate-300">
                  Space: {response.space_label}
                </span>
              </div>

              <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-3 font-mono text-sm text-white">
                {response.expression}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">
                    Decimal Result (NumPy)
                  </p>
                  <p className="mt-1 font-mono text-sm font-semibold text-emerald-300">
                    ({response.result.join(', ')})
                  </p>
                </div>
                <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">
                    Exact Symbolic Form (SymPy)
                  </p>
                  <p className="mt-1 font-mono text-sm font-semibold text-blue-300">
                    ({response.exact_result.join(', ')})
                  </p>
                </div>
              </div>

              <div>
                <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Component-Wise Steps
                </p>
                <ul className="space-y-1 font-mono text-xs text-slate-300">
                  {response.steps.map((step) => (
                    <li key={step} className="rounded bg-slate-900/70 px-2.5 py-1.5">
                      {step}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs leading-relaxed text-slate-300">{response.axiom_note}</p>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-700 bg-slate-950/40 p-5 text-center text-sm text-slate-400">
              Choose an operation on the left to compute exact results from FastAPI and see the
              illustrated vector space axiom.
            </div>
          )}
        </div>
      </div>
    </SectionCard>
  );
}
