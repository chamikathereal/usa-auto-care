import { clsx } from 'clsx';
export function Button({ variant='default', size='md', className, ...props }) {
  const base = "inline-flex items-center justify-center rounded-2xl font-medium transition focus:outline-none focus:ring-2 focus:ring-offset-2";
  const variants = {
    default: "bg-brand-blue text-white hover:bg-brand-navy focus:ring-brand-blue",
    secondary: "bg-zinc-900 text-white hover:bg-black",
    outline: "border border-zinc-300 hover:bg-zinc-50",
    ghost: "hover:bg-zinc-100"
  };
  const sizes = { sm: "h-9 px-3 text-sm", md: "h-11 px-5", lg: "h-12 px-6 text-base" };
  return <button className={clsx(base, variants[variant], sizes[size], className)} {...props} />
}
