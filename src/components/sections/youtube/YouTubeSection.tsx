import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Play, ArrowUpRight, Youtube } from 'lucide-react';
import { SOCIAL_LINKS, YOUTUBE_CHANNEL_VIDEOS, type YouTubeVideoItem } from '../../../lib/constants';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface VideoCardProps {
  video: YouTubeVideoItem;
  index: number;
  isGridInView: boolean;
  isPlaying: boolean;
  onPlay: () => void;
  className?: string;
}

const VideoCard: React.FC<VideoCardProps> = ({
  video,
  index,
  isGridInView,
  isPlaying,
  onPlay,
  className = '',
}) => {
  const [thumbSrc, setThumbSrc] = useState(
    `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={isGridInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{ duration: 0.48, delay: index * 0.06, ease: EASE_OUT_EXPO }}
      className={`group flex flex-col rounded-2xl bg-white border border-slate-200/80 shadow-[0_8px_30px_rgba(15,23,42,0.04)] hover:shadow-[0_16px_40px_rgba(255,105,0,0.10)] hover:border-[#ff6900]/35 transition-[box-shadow,border-color] duration-300 overflow-hidden will-change-transform ${className}`}
    >
      {/* 16:9 HD Thumbnail / Inline YouTube Player */}
      <div className="relative aspect-video w-full bg-slate-950 overflow-hidden">
        {isPlaying ? (
          <iframe
            src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="w-full h-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={onPlay}
            aria-label={`Play ${video.title}`}
            className="relative w-full h-full block text-left cursor-pointer focus:outline-none"
          >
            <img
              src={thumbSrc}
              alt={video.title}
              loading="lazy"
              decoding="async"
              onError={() => {
                const fallback = `https://i.ytimg.com/vi/${video.id}/mqdefault.jpg`;
                if (thumbSrc !== fallback) setThumbSrc(fallback);
              }}
              className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
            {/* Subtle dark vignette for contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent opacity-75 group-hover:opacity-60 transition-opacity duration-300" />

            {/* Centered Brand Play Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#ff6900] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(255,105,0,0.45)] group-hover:scale-110 group-hover:bg-[#ff7a1a] transition-all duration-300">
                <Play size={20} className="fill-white translate-x-[1.5px]" />
              </div>
            </div>

            {/* Duration Pill */}
            <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-sm text-white text-[11px] font-medium tracking-wide">
              {video.duration}
            </span>
          </button>
        )}
      </div>

      {/* Card Body */}
      <div className="flex items-start justify-between gap-3 p-4 sm:p-5">
        <div className="min-w-0">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ff6900] mb-1">
            Video 0{index + 1}
          </span>
          <h3 className="text-sm sm:text-base font-semibold text-slate-900 leading-snug line-clamp-2 group-hover:text-[#ff6900] transition-colors duration-200">
            {video.title}
          </h3>
        </div>
        <a
          href={video.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Watch ${video.title} on YouTube`}
          title="Open on YouTube"
          className="shrink-0 w-9 h-9 rounded-full bg-slate-100 hover:bg-[#ff6900] text-slate-600 hover:text-white flex items-center justify-center transition-colors duration-200"
        >
          <ArrowUpRight size={16} />
        </a>
      </div>
    </motion.article>
  );
};

export const YouTubeSection: React.FC = () => {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const isGridInView = useInView(gridRef, { once: true, amount: 0.12 });

  return (
    <section
      id="youtube-videos"
      className="relative w-full bg-[#fdfbf8] text-slate-900 py-14 sm:py-20 md:py-24 border-t border-black/[0.04] overflow-hidden"
    >
      {/* Subtle Ambient Brand Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[280px] rounded-full bg-[#ff6900]/[0.05] blur-[110px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ff6900]/10 border border-[#ff6900]/20 text-[#ff6900] text-xs font-semibold uppercase tracking-[0.16em] mb-4"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff6900]" />
              <span>IRONLUNG on YouTube</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-950 leading-[1.12]"
            >
              Watch IRONLUNG{' '}
              <span className="text-[#ff6900]">in Action.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="mt-3 text-sm sm:text-base md:text-lg text-slate-600 font-normal leading-relaxed"
            >
              Explore step-by-step guides, device walkthroughs, and setup tutorials directly from our official YouTube channel.
            </motion.p>
          </div>

          {/* YouTube Channel CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.22, ease: EASE_OUT_EXPO }}
            className="shrink-0"
          >
            <a
              href={SOCIAL_LINKS.youtubeVideos}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#ff6900] hover:bg-[#ff7a1a] text-white text-sm font-semibold shadow-[0_8px_24px_rgba(255,105,0,0.28)] hover:shadow-[0_10px_30px_rgba(255,105,0,0.42)] transition-[background-color,box-shadow] duration-200 whitespace-nowrap"
            >
              <Youtube size={18} className="shrink-0" />
              <span>YouTube</span>
              <ArrowUpRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </motion.div>
        </div>

        {/* First 5 Videos: Horizontal Swipe Carousel on Mobile, Balanced 6-Column Grid on Desktop */}
        <div
          ref={gridRef}
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 -mx-4 px-4 scrollbar-none sm:mx-0 sm:px-0 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-2 lg:grid-cols-6 sm:gap-6"
        >
          {YOUTUBE_CHANNEL_VIDEOS.map((video, idx) => {
            const spanClass =
              idx < 2
                ? 'lg:col-span-3'
                : idx === 4
                ? 'sm:col-span-2 lg:col-span-2'
                : 'lg:col-span-2';

            return (
              <VideoCard
                key={video.id}
                video={video}
                index={idx}
                isGridInView={isGridInView}
                isPlaying={activeVideoId === video.id}
                onPlay={() => setActiveVideoId(video.id)}
                className={`shrink-0 w-[82vw] max-w-[330px] snap-center sm:w-auto sm:max-w-none sm:shrink ${spanClass}`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default YouTubeSection;
