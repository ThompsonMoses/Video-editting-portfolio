import { cn } from '../../utils/cn';

export default function Button({ href, children, variant = 'primary', className = '', shimmer = false, size = 'md', ...props }) {
  const base = 'inline-flex items-center justify-center font-semibold rounded-full transition duration-300';
  const sizes = { md: 'px-8 py-4', lg: 'px-10 py-5 text-lg', sm: 'px-5 py-2 text-sm' };
  const variants = {
    primary: 'bg-white text-black hover:scale-105 shadow-[0_0_40px_rgba(255,255,255,0.15)]',
    outline: 'border border-white text-white hover:bg-white hover:text-black',
  };
  const classes = cn(base, sizes[size], variants[variant], shimmer && 'shine-btn', className);
  if (href) {
    return <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
  }
  return <button type="button" className={classes} {...props}>{children}</button>;
}
