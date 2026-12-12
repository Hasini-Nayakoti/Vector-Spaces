export default function SectionCard({
  title,
  subtitle,
  badge,
  action,
  children,
  className = '',
}) {
  return (
    <section
      className={`rounded-2xl border border-slate-800/90 bg-slate-900/75 p-5 sm:p-6 shadow-lg shadow-black/20 backdrop-blur-sm ${className}`}
    >
      {(title || subtitle || badge || action) && (
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-slate-800/80 pb-4">
          <div className="space-y-1">
            {badge && <div className="mb-1.5">{badge}</div>}
            {title && (
              <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-100">
                {title}
              </h2>
            )}
            {subtitle && <p className="text-sm text-slate-400">{subtitle}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </section>
  );
}
