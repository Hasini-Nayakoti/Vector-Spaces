import { useEffect, useRef } from 'react';
import Plotly from 'plotly.js-dist-min';

/**
 * Lightweight, responsive Plotly.js wrapper configured for the dark theme.
 */
export default function PlotlyChart({ data, layout = {}, config = {}, className = 'w-full h-80' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return undefined;

    const mergedLayout = {
      paper_bgcolor: 'rgba(0,0,0,0)',
      plot_bgcolor: 'rgba(15, 23, 42, 0.55)',
      font: {
        color: '#cbd5e1',
        family: 'Inter, system-ui, sans-serif',
        size: 12,
      },
      margin: { l: 48, r: 24, t: 36, b: 44 },
      ...layout,
    };

    const mergedConfig = {
      responsive: true,
      displaylogo: false,
      modeBarButtonsToRemove: ['lasso2d', 'select2d'],
      ...config,
    };

    Plotly.react(element, data, mergedLayout, mergedConfig);

    const observer = new ResizeObserver(() => {
      if (element) {
        Plotly.Plots.resize(element);
      }
    });
    observer.observe(element);

    return () => {
      observer.disconnect();
      Plotly.purge(element);
    };
  }, [data, layout, config]);

  return <div ref={containerRef} className={className} />;
}
