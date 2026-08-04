import { motion } from 'framer-motion';

export default function GlassCard({
  children,
  className = '',
  title,
  subtitle,
  icon: Icon,
  badge,
  action,
  animate = true
}) {
  const CardComponent = animate ? motion.div : 'div';
  const animationProps = animate
    ? {
        whileHover: { y: -4, transition: { duration: 0.2 } },
        initial: { opacity: 0, y: 15 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 }
      }
    : {};

  return (
    <CardComponent
      {...animationProps}
      className={`glass-card rounded-3xl p-6 border border-slate-200/50 dark:border-slate-800/80 relative overflow-hidden shadow-xl ${className}`}
    >
      {(title || badge) && (
        <div className="flex items-center justify-between mb-4 border-b border-slate-200/60 dark:border-slate-800/60 pb-3">
          <div className="flex items-center space-x-3">
            {Icon && (
              <div className="p-2.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 dark:text-indigo-400 shrink-0">
                <Icon className="w-5 h-5" />
              </div>
            )}
            <div>
              {title && <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 tracking-tight">{title}</h3>}
              {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {badge && (
              <span className="text-[11px] px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-600 dark:text-teal-300 font-semibold tracking-wide">
                {badge}
              </span>
            )}
            {action}
          </div>
        </div>
      )}
      {children}
    </CardComponent>
  );
}
