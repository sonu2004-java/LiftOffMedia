'use client';

import React, { useEffect } from 'react';
import type { VideoItem } from './VideoGallery';

interface VideoModalProps {
  video: VideoItem;
  onClose: () => void;
}

const VideoModal: React.FC<VideoModalProps> = ({ video, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[200] bg-background/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-card border border-border"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-[11px] font-bold uppercase tracking-[0.3em] text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
          aria-label="Close video"
        >
          Close ✕
        </button>

        {/* Video embed */}
        <div className="aspect-video w-full bg-background">
          <iframe
            src={video.videoUrl}
            title={video.title}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Video info */}
        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-border">
          <div>
            <h2 className="font-display text-2xl italic font-light text-foreground">
              {video.title}
            </h2>
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-muted-foreground mt-1">
              {video.category} · {video.client} · {video.year} · {video.duration}
            </p>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground border border-border px-4 py-2 flex-shrink-0">
            {video.duration}
          </span>
        </div>
      </div>
    </div>
  );
};

export default VideoModal;