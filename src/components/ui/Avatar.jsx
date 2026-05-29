import { avatarUrl } from '../../data/content';
import { cn } from '../../utils/cn';

export default function Avatar({ name, size = 'md', className = '' }) {
  const sizes = { sm: 'w-10 h-10', md: 'w-12 h-12', lg: 'w-14 h-14' };
  if (name) {
    return <img src={avatarUrl(name)} alt="" className={cn('rounded-full object-cover', sizes[size], className)} loading="lazy" />;
  }
  return <div className={cn('rounded-full bg-gradient-to-br from-gray-300 to-gray-700', sizes[size], className)} aria-hidden />;
}
