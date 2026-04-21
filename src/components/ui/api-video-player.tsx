
import React from 'react';

interface ApiVideoPlayerProps {
  video: {
    id: string;
  };
  style?: React.CSSProperties;
  controls?: Array<'play' | 'progress' | 'volume' | 'fullscreen'>;
}

export const ApiVideoPlayer: React.FC<ApiVideoPlayerProps> = ({ video, style, controls = ['play', 'progress', 'volume', 'fullscreen'] }) => {
  const controlsParam = controls.join(',');
  
  return (
    <iframe
      src={`https://embed.api.video/vod/${video.id}?controls=${controlsParam}`}
      width="100%"
      height="100%"
      frameBorder="0"
      scrolling="no"
      allowFullScreen={true}
      style={style}
    />
  );
};
