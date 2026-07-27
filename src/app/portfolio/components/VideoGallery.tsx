
'use client';


import React, { useState, useRef } from 'react';

import one from "../../../../public/assets/images/1.jpeg";
import Two from "../../../../public/assets/images/2.jpeg";
import Three from "../../../../public/assets/images/3.jpg";
import Four from "../../../../public/assets/images/4.jpeg";
import Five from "../../../../public/assets/images/5.jpg";
import Six from "../../../../public/assets/images/6.jpg";
import Seven from "../../../../public/assets/images/7.jpeg";
import clara from "../../../../public/assets/images/clara.jpeg";
import Deep from "../../../../public/assets/images/Deep.jpeg";
import MJ from "../../../../public/assets/images/MJ.jpeg";

// import  from "../../../../public/assets/images/4.jpeg";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface VideoItem {
  id: string;
  title?: string;
  description?: string;
  videoUrl: string;
  thumbnail: string;
  thumbnailAlt: string;
}

export interface PortfolioData {
  landscapeVideos: VideoItem[];
  portraitVideos: VideoItem[];
  studioVideo: VideoItem | null;
}
function getEmbedUrl(url) {
  if (url.includes("embed")) return url;

  const match = url.match(/(?:v=|\/shorts\/)([^&]+)/);
  if (match && match[1]) {
    return `https://www.youtube.com/embed/${match[1]}`;
  }

  return url;
}
// ─── Initial Data ─────────────────────────────────────────────────────────────

const initialData: PortfolioData = {
  landscapeVideos: [
    {
      id: 'l1',
      title: 'LiftOffMedia',
      description: 'our studio showreel showcasing the full range of production capabilities.',
      videoUrl: 'https://www.youtube.com/watch?v=EI2m6X_sxwU',
      thumbnail: one.src,
      thumbnailAlt: 'Cinematic landscape brand film still with dramatic lighting'
    },
    {
      id: 'l2',
      title: 'Documentary Teaser',
      description: 'A documentary Teaser video for our client..',
      videoUrl: 'https://www.youtube.com/watch?v=4vAQLn6V7FQ',
      thumbnail: Three.src,
      thumbnailAlt: 'Dark product photography setup with dramatic rim lighting'
    },
    {
      id: 'l3',
      title: 'Parallax Animation Showreel',
      description: 'This reel showcases our passion for cinematic visual storytelling, combining parallax animation',
      videoUrl: 'https://www.youtube.com/watch?v=MqcQbPDDA6I',
      thumbnail: clara.src,
      thumbnailAlt: 'Nighttime cityscape with atmospheric lighting'
    }, {
      id: 'l4',
      title: ' our client ',
      description: 'My Journey Through 30 Yrs of Hospitality, Finance & Media | Lessons That Changed My Life',
      videoUrl: 'https://www.youtube.com/watch?v=X45mg0ylebE',
      thumbnail: Deep.src,
      thumbnailAlt: 'Nighttime cityscape with atmospheric lighting'
    }],

  portraitVideos: [
    {
      id: 'p1',
      title: 'product commercial — Hell Energy Drink',
      description: 'Energy drink reel for social media.',
      videoUrl: 'https://www.youtube.com/shorts/vtmqiTRcOq0',
      thumbnail: Four.src,
      thumbnailAlt: 'Athlete training in dark gym with dramatic backlight'
    },
    {
      id: 'p2',
      title: 'A video for our client | AIRDECK ',
      description: 'Train Like an Airline Pilot Before You Even Fly! | Airdeck VPT',
      videoUrl: 'https://www.youtube.com/shorts/kGWQ-ETiiRc',
      thumbnail: MJ.src,
      thumbnailAlt: 'Professional film studio interior with lighting rigs'
    },
    {
      id: 'p3',
      title: 'perfume film.',
      description: 'perfume film for Bombay Shaving Company.',
      videoUrl: 'https://www.youtube.com/shorts/YuG54AMs82s',
      thumbnail: Five.src,
      thumbnailAlt: 'Skincare products on dark marble surface with soft lighting'



    },
    {
      id: 'p4',
      title: 'AI cafe reel.',
      description: 'A cinematic AI showcase of cafe reel..',
      videoUrl: 'https://www.youtube.com/shorts/BxWhEHQkpkw',
      thumbnail: Seven.src,
      thumbnailAlt: 'Professional film studio interior with lighting rigs'

    },
    {
      id: 'p5',
      title: 'Liftoff Studio Tour',
      description: 'Liftoff Studio Tour.',
      videoUrl: 'https://www.youtube.com/shorts/L0vAp54WI-0',
      thumbnail: Six.src,
      thumbnailAlt: 'Healthcare professional in modern clinic environment'

    }],

  studioVideo: {
    id: 'sv1',
    title: 'What is LiftOffMedia ?',
    description: 'A cinematic showcase of our studio and team..',
    videoUrl: 'https://www.youtube.com/watch?v=AZ_3IbfmEpo',
    thumbnail: Two.src,
    thumbnailAlt: 'Professional film studio with camera equipment and dramatic lighting'
  }
};

// ─── Video Form Modal ─────────────────────────────────────────────────────────

interface VideoFormProps {
  initial?: Partial<VideoItem>;
  onSave: (v: VideoItem) => void;
  onCancel: () => void;
}

const emptyVideo = (): VideoItem => ({
  id: Date.now().toString(),
  title: '',
  description: '',
  videoUrl: '',
  thumbnail: '',
  thumbnailAlt: ''
});

const VideoForm: React.FC<VideoFormProps> = ({ initial, onSave, onCancel }) => {
  const [form, setForm] = useState<VideoItem>({ ...emptyVideo(), ...initial });

  const set = (key: keyof VideoItem, val: string) =>
    setForm((prev) => ({ ...prev, [key]: val }));

  return (
    <div className="fixed inset-0 z-[300] bg-background/95 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-card border border-border p-8 space-y-4">
        <h3 className="font-display text-2xl italic font-light text-foreground mb-2">
          {initial?.id ? 'Edit Video' : 'Add Video'}
        </h3>
        {[
          { label: 'Title (optional)', key: 'title' as const, placeholder: 'Video title' },
          { label: 'Description (optional)', key: 'description' as const, placeholder: 'Short description' },
          { label: 'Video URL (YouTube embed)', key: 'videoUrl' as const, placeholder: 'https://www.youtube.com/embed/ly36kn0ug4k' },
          { label: 'Thumbnail URL', key: 'thumbnail' as const, placeholder: 'https://...' },
          { label: 'Thumbnail Alt Text', key: 'thumbnailAlt' as const, placeholder: 'Describe the image' }].
          map(({ label, key, placeholder }) =>
            <div key={key}>
              <label className="block text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground mb-1">
                {label}
              </label>
              <input
                value={form[key] as string || ''}
                onChange={(e) => set(key, e.target.value)}
                placeholder={placeholder}
                className="w-full bg-input border border-border text-foreground text-sm px-3 py-2 focus:outline-none focus:border-foreground/50" />

            </div>
          )}
        <div className="flex gap-3 pt-2">
          <button
            onClick={() => onSave(form)}
            className="flex-1 bg-foreground text-background text-[11px] font-bold uppercase tracking-[0.2em] py-3 hover:bg-accent transition-colors">

            Save
          </button>
          <button
            onClick={onCancel}
            className="flex-1 border border-border text-muted-foreground text-[11px] font-bold uppercase tracking-[0.2em] py-3 hover:text-foreground transition-colors">

            Cancel
          </button>
        </div>
      </div>
    </div>);

};

// ─── Play Modal ───────────────────────────────────────────────────────────────

interface PlayModalProps {
  video: VideoItem;
  onClose: () => void;
}

const PlayModal: React.FC<PlayModalProps> = ({ video, onClose }) =>
  <div
    className="fixed inset-0 z-[200] bg-background/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
    onClick={onClose}>

    <div
      className="relative w-full max-w-5xl bg-card border border-border"
      onClick={(e) => e.stopPropagation()}>

      <button
        onClick={onClose}
        className="absolute -top-10 right-0 text-[11px] font-bold uppercase tracking-[0.3em] text-muted-foreground hover:text-foreground transition-colors">

        Close ✕
      </button>
      <div className="aspect-video w-full bg-background">
        <iframe
          src={getEmbedUrl(video.videoUrl)}
          title={video.title || 'Video'}
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen />

      </div>
      {(video.title || video.description) &&
        <div className="p-6 border-t border-border">
          {video.title &&
            <h2 className="font-display text-2xl italic font-light text-foreground">{video.title}</h2>
          }
          {video.description &&
            <p className="text-sm text-muted-foreground mt-1">{video.description}</p>
          }
        </div>
      }
    </div>
  </div>;


// ─── Landscape Carousel ───────────────────────────────────────────────────────

interface LandscapeCarouselProps {
  videos: VideoItem[];
  isAdmin: boolean;
  onDelete: (id: string) => void;
  onEdit: (v: VideoItem) => void;
  onAdd: () => void;
}

const LandscapeCarousel: React.FC<LandscapeCarouselProps> = ({
  videos,
  isAdmin,
  onDelete,
  onEdit,
  onAdd
}) => {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState<VideoItem | null>(null);

  const prev = () => setCurrent((c) => (c - 1 + videos.length) % videos.length);
  const next = () => setCurrent((c) => (c + 1) % videos.length);

  const video = videos[current];

  return (
    <div className="mb-24">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-4 mb-2">
            <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-muted-foreground">
              Landscape Films
            </span>
            <div className="h-[1px] w-12 bg-border" />
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-light italic text-foreground">
            Horizontal Videos
          </h2>
        </div>
        {isAdmin &&
          <button
            onClick={onAdd}
            className="border border-foreground text-foreground text-[10px] font-bold uppercase tracking-[0.3em] px-4 py-2 hover:bg-foreground hover:text-background transition-all">

            + Add Video
          </button>
        }
      </div>

      {videos.length === 0 ?
        <div className="border border-border aspect-video flex items-center justify-center text-muted-foreground">
          <p className="font-display text-2xl italic">No landscape videos yet.</p>
        </div> :

        <div className="relative">
          {/* Main slide */}
          <div className="relative aspect-video overflow-hidden border border-border group">
            <img
              src={video.thumbnail}
              alt={video.thumbnailAlt}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />

            <div className="absolute inset-0 bg-background/30 group-hover:bg-background/10 transition-all duration-300" />
            {!isAdmin &&
              <button
                onClick={() => setPlaying(video)}
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-label={`Play ${video.title || 'video'}`}>

                <div className="w-16 h-16 border border-white/60 flex items-center justify-center bg-background/60 backdrop-blur-sm hover:bg-background/80 transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </button>
            }
            {/* Counter */}
            <span className="absolute bottom-4 right-4 text-[10px] font-bold tracking-[0.2em] bg-background/80 text-foreground px-3 py-1">
              {current + 1} / {videos.length}
            </span>
          </div>

          {/* Info + nav */}
          <div className="flex items-center justify-between mt-4">
            <div>
              {video.title &&
                <h3 className="font-display text-xl italic font-light text-foreground">{video.title}</h3>
              }
              {video.description &&
                <p className="text-sm text-muted-foreground mt-1">{video.description}</p>
              }
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button
                onClick={prev}
                className="w-10 h-10 border border-border text-foreground flex items-center justify-center hover:border-foreground/50 transition-colors"
                aria-label="Previous video">

                ←
              </button>
              <button
                onClick={next}
                className="w-10 h-10 border border-border text-foreground flex items-center justify-center hover:border-foreground/50 transition-colors"
                aria-label="Next video">

                →
              </button>
            </div>
          </div>

          {/* Admin controls */}
          {isAdmin &&
            <div className="flex gap-2 mt-3">
              <button
                onClick={() => onEdit(video)}
                className="border border-border text-foreground text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-2 hover:border-foreground/50 transition-colors">

                ✎ Edit
              </button>
              <button
                onClick={() => onDelete(video.id)}
                className="border border-red-700/40 text-red-400 text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-2 hover:bg-red-900/20 transition-colors">

                ✕ Delete
              </button>
            </div>
          }
        </div>
      }

      {playing && <PlayModal video={playing} onClose={() => setPlaying(null)} />}
    </div>);

};

// ─── Portrait Carousel ────────────────────────────────────────────────────────

interface PortraitCarouselProps {
  videos: VideoItem[];
  isAdmin: boolean;
  onDelete: (id: string) => void;
  onEdit: (v: VideoItem) => void;
  onAdd: () => void;
}

const PortraitCarousel: React.FC<PortraitCarouselProps> = ({
  videos,
  isAdmin,
  onDelete,
  onEdit,
  onAdd
}) => {
  const [startIdx, setStartIdx] = useState(0);
  const [playing, setPlaying] = useState<VideoItem | null>(null);
  const visible = 3;

  const prev = () => setStartIdx((i) => Math.max(0, i - 1));
  const next = () => setStartIdx((i) => Math.min(videos.length - visible, i + 1));

  const shown = videos.slice(startIdx, startIdx + visible);

  return (
    <div className="mb-24">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-4 mb-2">
            <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-muted-foreground">
              Portrait Reels
            </span>
            <div className="h-[1px] w-12 bg-border" />
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-light italic text-foreground">
            Vertical Videos
          </h2>
        </div>
        {isAdmin &&
          <button
            onClick={onAdd}
            className="border border-foreground text-foreground text-[10px] font-bold uppercase tracking-[0.3em] px-4 py-2 hover:bg-foreground hover:text-background transition-all">

            + Add Video
          </button>
        }
      </div>

      {videos.length === 0 ?
        <div className="border border-border h-64 flex items-center justify-center text-muted-foreground">
          <p className="font-display text-2xl italic">No portrait videos yet.</p>
        </div> :

        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {shown.map((video) =>
              <div key={video.id} className="group relative border border-border overflow-hidden">
                {/* 9:16 aspect ratio */}
                <div className="relative overflow-hidden" style={{ aspectRatio: '9/16' }}>
                  <img
                    src={video.thumbnail}
                    alt={video.thumbnailAlt}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />

                  <div className="absolute inset-0 bg-background/30 group-hover:bg-background/10 transition-all duration-300" />
                  {!isAdmin &&
                    <button
                      onClick={() => setPlaying(video)}
                      className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      aria-label={`Play ${video.title || 'video'}`}>

                      <div className="w-12 h-12 border border-white/60 flex items-center justify-center bg-background/60 backdrop-blur-sm">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </button>
                  }
                </div>
                <div className="p-4">
                  {video.title &&
                    <h3 className="font-display text-base italic font-light text-foreground truncate">
                      {video.title}
                    </h3>
                  }
                  {video.description &&
                    <p className="text-[11px] text-muted-foreground mt-1 line-clamp-2">{video.description}</p>
                  }
                  {isAdmin &&
                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => onEdit(video)}
                        className="flex-1 border border-border text-foreground text-[10px] font-bold uppercase tracking-[0.2em] py-1.5 hover:border-foreground/50 transition-colors">

                        ✎ Edit
                      </button>
                      <button
                        onClick={() => onDelete(video.id)}
                        className="flex-1 border border-red-700/40 text-red-400 text-[10px] font-bold uppercase tracking-[0.2em] py-1.5 hover:bg-red-900/20 transition-colors">

                        ✕ Delete
                      </button>
                    </div>
                  }
                </div>
              </div>
            )}
          </div>

          {/* Navigation */}
          {videos.length > visible &&
            <div className="flex gap-2 mt-6">
              <button
                onClick={prev}
                disabled={startIdx === 0}
                className="w-10 h-10 border border-border text-foreground flex items-center justify-center hover:border-foreground/50 transition-colors disabled:opacity-30"
                aria-label="Previous">

                ←
              </button>
              <button
                onClick={next}
                disabled={startIdx >= videos.length - visible}
                className="w-10 h-10 border border-border text-foreground flex items-center justify-center hover:border-foreground/50 transition-colors disabled:opacity-30"
                aria-label="Next">

                →
              </button>
              <span className="ml-2 text-[11px] text-muted-foreground self-center">
                {startIdx + 1}–{Math.min(startIdx + visible, videos.length)} of {videos.length}
              </span>
            </div>
          }
        </>
      }

      {playing && <PlayModal video={playing} onClose={() => setPlaying(null)} />}
    </div>);

};

// ─── Studio Video Section ─────────────────────────────────────────────────────

interface StudioVideoSectionProps {
  video: VideoItem | null;
  isAdmin: boolean;
  onDelete: () => void;
  onEdit: (v: VideoItem) => void;
  onAdd: () => void;
}

const StudioVideoSection: React.FC<StudioVideoSectionProps> = ({
  video,
  isAdmin,
  onDelete,
  onEdit,
  onAdd
}) => {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="mb-16">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-4 mb-2">
            <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-muted-foreground">
              Studio Showreel
            </span>
            <div className="h-[1px] w-12 bg-border" />
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-light italic text-foreground">
            Main Studio Video
          </h2>
        </div>
        {isAdmin && !video &&
          <button
            onClick={onAdd}
            className="border border-foreground text-foreground text-[10px] font-bold uppercase tracking-[0.3em] px-4 py-2 hover:bg-foreground hover:text-background transition-all">

            + Set Studio Video
          </button>
        }
      </div>

      {!video ?
        <div className="border border-border aspect-video flex items-center justify-center text-muted-foreground">
          <p className="font-display text-2xl italic">No studio video set.</p>
        </div> :

        <div className="relative border border-border overflow-hidden group">
          <div className="relative aspect-video">
            <img
              src={video.thumbnail}
              alt={video.thumbnailAlt}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />

            <div className="absolute inset-0 bg-background/40 group-hover:bg-background/20 transition-all duration-300" />
            {!isAdmin &&
              <button
                onClick={() => setPlaying(true)}
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-label={`Play ${video.title || 'studio video'}`}>

                <div className="w-20 h-20 border border-white/60 flex items-center justify-center bg-background/60 backdrop-blur-sm hover:bg-background/80 transition-colors">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </button>
            }
          </div>
          <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-border">
            <div>
              {video.title &&
                <h3 className="font-display text-2xl italic font-light text-foreground">{video.title}</h3>
              }
              {video.description &&
                <p className="text-sm text-muted-foreground mt-1">{video.description}</p>
              }
            </div>
            {isAdmin &&
              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={() => onEdit(video)}
                  className="border border-border text-foreground text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-2 hover:border-foreground/50 transition-colors">

                  ✎ Edit
                </button>
                <button
                  onClick={onDelete}
                  className="border border-red-700/40 text-red-400 text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-2 hover:bg-red-900/20 transition-colors">

                  ✕ Delete
                </button>
              </div>
            }
          </div>
        </div>
      }

      {playing && video && <PlayModal video={video} onClose={() => setPlaying(false)} />}
    </div>);

};

// ─── Main Portfolio Gallery ───────────────────────────────────────────────────

type AddTarget = 'landscape' | 'portrait' | 'studio';

const PortfolioGallery: React.FC = () => {
  const [data, setData] = useState<PortfolioData>(initialData);
  const [isAdmin, setIsAdmin] = useState(false);
  const [addTarget, setAddTarget] = useState<AddTarget | null>(null);
  const [editingVideo, setEditingVideo] = useState<{ target: AddTarget; video: VideoItem; } | null>(null);
  const [showPasswordPrompt, setShowPasswordPrompt] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState(false);

  const DASHBOARD_PASSWORD = '8920305461';

  const handleDashboardClick = () => {
    if (isAdmin) {
      setIsAdmin(false);
    } else {
      setShowPasswordPrompt(true);
      setPasswordInput('');
      setPasswordError(false);
    }
  };

  const handlePasswordSubmit = () => {
    if (passwordInput === DASHBOARD_PASSWORD) {
      setIsAdmin(true);
      setShowPasswordPrompt(false);
      setPasswordInput('');
      setPasswordError(false);
    } else {
      setPasswordError(true);
    }
  };

  const handlePasswordKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handlePasswordSubmit();
    if (e.key === 'Escape') {
      setShowPasswordPrompt(false);
      setPasswordInput('');
      setPasswordError(false);
    }
  };

  // ── Landscape handlers ──
  const handleLandscapeDelete = (id: string) =>
    setData((d) => ({ ...d, landscapeVideos: d.landscapeVideos.filter((v) => v.id !== id) }));

  const handleLandscapeEdit = (updated: VideoItem) =>
    setData((d) => ({
      ...d,
      landscapeVideos: d.landscapeVideos.map((v) => v.id === updated.id ? updated : v)
    }));

  const handleLandscapeAdd = (v: VideoItem) =>
    setData((d) => ({ ...d, landscapeVideos: [...d.landscapeVideos, v] }));

  // ── Portrait handlers ──
  const handlePortraitDelete = (id: string) =>
    setData((d) => ({ ...d, portraitVideos: d.portraitVideos.filter((v) => v.id !== id) }));

  const handlePortraitEdit = (updated: VideoItem) =>
    setData((d) => ({
      ...d,
      portraitVideos: d.portraitVideos.map((v) => v.id === updated.id ? updated : v)
    }));

  const handlePortraitAdd = (v: VideoItem) =>
    setData((d) => ({ ...d, portraitVideos: [...d.portraitVideos, v] }));

  // ── Studio handlers ──
  const handleStudioDelete = () => setData((d) => ({ ...d, studioVideo: null }));
  const handleStudioEdit = (updated: VideoItem) => setData((d) => ({ ...d, studioVideo: updated }));
  const handleStudioAdd = (v: VideoItem) => setData((d) => ({ ...d, studioVideo: v }));

  // ── Form save ──
  const handleFormSave = (v: VideoItem) => {
    if (editingVideo) {
      if (editingVideo.target === 'landscape') handleLandscapeEdit(v); else
        if (editingVideo.target === 'portrait') handlePortraitEdit(v); else
          handleStudioEdit(v);
      setEditingVideo(null);
    } else if (addTarget) {
      if (addTarget === 'landscape') handleLandscapeAdd(v); else
        if (addTarget === 'portrait') handlePortraitAdd(v); else
          handleStudioAdd(v);
      setAddTarget(null);
    }
  };

  const showForm = addTarget !== null || editingVideo !== null;

  return (
    <section className="py-16 px-6 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Admin toggle */}
        {/* <div className="flex justify-end mb-12">
          <button
            onClick={handleDashboardClick}
            className={`text-[10px] font-bold uppercase tracking-[0.3em] px-4 py-2 transition-all ${
            isAdmin ?
            'bg-red-900/30 border border-red-700/50 text-red-400' : 'border border-border text-muted-foreground hover:text-foreground'}`
            }>
            
            {isAdmin ? '✕ Exit Dashboard' : '⚙ Dashboard'}
          </button>
        </div> */}

        {/* Password Modal */}
        {showPasswordPrompt && (
          <div
            className="fixed inset-0 z-[400] bg-background/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => { setShowPasswordPrompt(false); setPasswordInput(''); setPasswordError(false); }}
          >
            <div
              className="w-full max-w-sm bg-card border border-border p-8 space-y-5"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="font-display text-2xl italic font-light text-foreground">Dashboard Access</h3>
              <p className="text-[11px] text-muted-foreground tracking-[0.1em]">Enter the password to access the dashboard.</p>
              <div>
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => { setPasswordInput(e.target.value); setPasswordError(false); }}
                  onKeyDown={handlePasswordKeyDown}
                  placeholder="Password"
                  autoFocus
                  className={`w-full bg-input border text-foreground text-sm px-3 py-2 focus:outline-none transition-colors ${passwordError ? 'border-red-500' : 'border-border focus:border-foreground/50'
                    }`}
                />
                {passwordError && (
                  <p className="text-[11px] text-red-400 mt-1">Incorrect password. Try again.</p>
                )}
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handlePasswordSubmit}
                  className="flex-1 bg-foreground text-background text-[11px] font-bold uppercase tracking-[0.2em] py-3 hover:bg-accent transition-colors"
                >
                  Enter
                </button>
                <button
                  onClick={() => { setShowPasswordPrompt(false); setPasswordInput(''); setPasswordError(false); }}
                  className="flex-1 border border-border text-muted-foreground text-[11px] font-bold uppercase tracking-[0.2em] py-3 hover:text-foreground transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Landscape Section */}
        <LandscapeCarousel
          videos={data.landscapeVideos}
          isAdmin={isAdmin}
          onDelete={handleLandscapeDelete}
          onEdit={(v) => setEditingVideo({ target: 'landscape', video: v })}
          onAdd={() => setAddTarget('landscape')} />


        {/* Portrait Section */}
        <PortraitCarousel
          videos={data.portraitVideos}
          isAdmin={isAdmin}
          onDelete={handlePortraitDelete}
          onEdit={(v) => setEditingVideo({ target: 'portrait', video: v })}
          onAdd={() => setAddTarget('portrait')} />


        {/* Studio Video Section */}
        <StudioVideoSection
          video={data.studioVideo}
          isAdmin={isAdmin}
          onDelete={handleStudioDelete}
          onEdit={(v) => setEditingVideo({ target: 'studio', video: v })}
          onAdd={() => setAddTarget('studio')} />

      </div>

      {/* Video Form Modal */}
      {showForm &&
        <VideoForm
          initial={editingVideo?.video}
          onSave={handleFormSave}
          onCancel={() => {
            setAddTarget(null);
            setEditingVideo(null);
          }} />

      }
    </section>);

};

export default PortfolioGallery;