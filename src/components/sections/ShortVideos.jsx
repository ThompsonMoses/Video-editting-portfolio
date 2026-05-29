import { SHORT_VIDEOS } from '../../data/content';
import Avatar from '../ui/Avatar';
import SectionLabel from '../ui/SectionLabel';
import YouTubeEmbed from '../ui/YouTubeEmbed';
import GoogleDriveEmbed from '../ui/GoogleDriveEmbed';
import InstagramEmbed from '../ui/InstagramEmbed';

export default function ShortVideos() {
  return (
    <section id="work" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-12">
        <SectionLabel>Short Videos</SectionLabel>
        <h2 className="text-4xl mt-6">Scroll-Stopping Edits</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {SHORT_VIDEOS.map((video) => (
          <article key={video.id + video.name} className="bg-[#151515] rounded-3xl p-4 border border-white/5 hover:border-white/20 transition">
            {video.source === 'drive' ? (
              <GoogleDriveEmbed videoId={video.id} title={`${video.name} short video`} aspect="portrait" />
            ) : video.source === 'instagram' ? (
              <InstagramEmbed videoId={video.id} title={`${video.name} short video`} aspect="portrait" />
            ) : (
              <YouTubeEmbed videoId={video.id} title={`${video.name} short video`} aspect="portrait" />
            )}
            <div className="flex items-center gap-3 mt-4">
              <Avatar name={video.name} size="sm" />
              <div>
                <h4 className="font-semibold">{video.name}</h4>
                <p className="text-sm text-gray-500">{video.followers}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
