import { motion } from 'framer-motion';

export default function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  isDisabled = false,
  icon: Icon,
  className = '',
  ariaLabel,
  type = 'button'
}) {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-2xl transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-gradient-to-r from-indigo-600 via-indigo-500 to-teal-500 hover:from-indigo-500 hover:to-teal-400 text-white shadow-lg shadow-indigo-500/25 border border-indigo-400/30',
    secondary: 'glass-card text-slate-100 dark:text-slate-100 hover:border-indigo-500/40 hover:bg-slate-800/60 dark:hover:bg-slate-800/80 border border-slate-700/60 shadow-md',
    outline: 'bg-transparent border border-slate-700 hover:border-indigo-400 text-slate-300 hover:text-white',
    ghost: 'bg-transparent hover:bg-slate-800/50 text-slate-400 hover:text-slate-200'
  };

  const sizes = {
    sm: 'px-3.5 py-1.5 text-xs gap-1.5',
    md: 'px-5 py-2.5 text-xs sm:text-sm gap-2',
    lg: 'px-7 py-3.5 text-sm font-bold gap-2.5'
  };

  return (
    <motion.button
      whileHover={!isDisabled && !isLoading ? { scale: 1.03 } : {}}
      whileTap={!isDisabled && !isLoading ? { scale: 0.97 } : {}}
      type={type}
      onClick={onClick}
      disabled={isDisabled || isLoading}
      aria-label={ariaLabel || (typeof children === 'string' ? children : 'Button')}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {isLoading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : Icon ? (
        <Icon className="w-4 h-4 shrink-0" />
      ) : null}
      <span>{children}</span>
    </motion.button>
  );
}
