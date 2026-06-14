import { clsx } from 'clsx';
export function Card({ className, ...props }) {
  return <div className={clsx("rounded-3xl border border-zinc-200 bg-white shadow-sm", className)} {...props} />
}
export function CardHeader({ className, ...props }) {
  return <div className={clsx("p-6 pb-3", className)} {...props} />
}
export function CardContent({ className, ...props }) {
  return <div className={clsx("p-6 pt-0", className)} {...props} />
}
