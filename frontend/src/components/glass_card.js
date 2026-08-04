export default function GlassCard({ children, className = "", title, icon: Icon, badge }) {
  return (
    <div className={`glass-card rounded-2xl p-5 border border-slate-800/80 relative overflow-hidden ${className}`}>
      {title && (
        <div className="flex items-center justify-between mb-4 border-b border-slate-800/60 pb-3">
          <div className="flex items-center space-x-2.5">
            {Icon && (
              <div className="p-2 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
                <Icon className="w-4 h-4" />
              </div>
            )}
            <h3 className="text-sm font-semibold text-slate-100 tracking-wide">{title}</h3>
          </div>
          {badge && (
            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 font-medium">
              {badge}
            </span>
          )}
        </div>
      )}
      {children}
    </div>
  );
}
