import { youtubeEmbed } from '../../data/content';
import { cn } from '../../utils/cn';

export default function YouTubeEmbed({ videoId, title = 'video', aspect = 'video' }) {
  const aspectClass = aspect === 'portrait' ? 'aspect-[9/16]' : 'aspect-video';
  return (
    <div className={cn('overflow-hidden rounded-2xl', aspectClass)}>
      <iframe className="w-full h-full" src={youtubeEmbed(videoId)} title={title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen loading="lazy" />
    </div>
  );
}
