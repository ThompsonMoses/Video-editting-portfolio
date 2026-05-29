import { LONG_VIDEOS } from '../../data/content';
import SectionLabel from '../ui/SectionLabel';
import YouTubeEmbed from '../ui/YouTubeEmbed';
import GoogleDriveEmbed from '../ui/GoogleDriveEmbed';

export default function LongVideos() {
  return (
    <section className="py-12 px-6 max-w-7xl mx-auto">
      <div className="mb-12">
        <SectionLabel>Long Videos</SectionLabel>
        <h2 className="text-4xl mt-6">Cinematic Long-Form Storytelling</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {LONG_VIDEOS.map((video) => (
          <article key={video.id} className="rounded-3xl overflow-hidden border border-white/5 bg-[#151515] p-4 hover:border-white/20 transition">
            {video.source === 'drive' ? (
              <GoogleDriveEmbed videoId={video.id} title="Long form video" aspect="video" />
            ) : (
              <YouTubeEmbed videoId={video.id} title="Long form video" aspect="video" />
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
