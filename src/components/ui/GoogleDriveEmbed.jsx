import { useState } from 'react';

export default function GoogleDriveEmbed({ videoId, title, aspect = 'landscape' }) {
  const [isLoading, setIsLoading] = useState(true);
  const aspectRatio = aspect === 'video' ? 'aspect-video' : aspect === 'portrait' ? 'aspect-[9/16]' : 'aspect-video';

  return (
    <div className={`${aspectRatio} rounded-2xl overflow-hidden bg-black w-full relative`}>
      {isLoading && (
        <div className="absolute inset-0 bg-gray-900 flex items-center justify-center z-10">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-white"></div>
        </div>
      )}
      <iframe
        src={`https://drive.google.com/file/d/${videoId}/preview`}
        title={title}
        className="w-full h-full"
        allow="autoplay"
        onLoad={() => setIsLoading(false)}
        allowFullScreen
      />
    </div>
  );
}