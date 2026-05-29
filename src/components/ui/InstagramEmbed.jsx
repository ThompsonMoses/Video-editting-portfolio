import { useEffect } from 'react';

export default function InstagramEmbed({ videoId, title, aspect = 'landscape' }) {
  const aspectRatio = aspect === 'portrait' ? 'aspect-[9/16]' : 'aspect-video';

  useEffect(() => {
    // Reload Instagram's embed script after component mounts
    const script = document.createElement('script');
    script.src = '//www.instagram.com/embed.js';
    script.async = true;
    document.body.appendChild(script);

    // Process embeds if script already loaded
    if (window.instgrm) {
      window.instgrm.Embeds.process();
    }
  }, [videoId]);

  return (
    <div className={`${aspectRatio} rounded-2xl overflow-hidden bg-black flex items-center justify-center`}>
      <blockquote
        className="instagram-media"
        data-instgrm-permalink={`https://www.instagram.com/p/${videoId}/`}
        data-instgrm-version="14"
        style={{ width: '100%', maxWidth: '500px' }}
      />
    </div>
  );
}