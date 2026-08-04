export default function Skeleton({ className = 'h-4 w-full', rounded = 'rounded-xl' }) {
  return (
    <div
      className={`bg-slate-800/60 dark:bg-slate-800/80 animate-pulse ${rounded} ${className}`}
    />
  );
}
