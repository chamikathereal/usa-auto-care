import { clsx } from 'clsx';
export function Badge({ className, ...props }) {
  return <span className={clsx("inline-flex items-center rounded-full bg-brand-red/10 text-brand-red px-3 py-1 text-xs font-medium", className)} {...props} />
}
