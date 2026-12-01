/** External YouTube video URL opened by Hero "Watch Video" and "OUR STORY" triggers. */
export const YOUTUBE_VIDEO_URL = 'https://www.youtube.com/watch?v=P6O7D4SdIbE';

/** Social media links displayed in the shared website footer. */
export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/ironlung.in/?hl=en',
  youtube: 'https://www.youtube.com/@Ironlung_in',
  youtubeVideos: 'https://www.youtube.com/@Ironlung_in/videos',
} as const;

export interface YouTubeVideoItem {
  id: string;
  title: string;
  duration: string;
  url: string;
}

/** First five videos from the official @Ironlung_in YouTube channel. */
export const YOUTUBE_CHANNEL_VIDEOS: readonly YouTubeVideoItem[] = [
  {
    id: 'psTvguKilE8',
    title: 'How to Add a New Member to an Ironlung Device (English)',
    duration: '0:57',
    url: 'https://www.youtube.com/watch?v=psTvguKilE8',
  },
  {
    id: '6oa0EO7qQt4',
    title: 'How to Use Ironlung Device (English)',
    duration: '0:44',
    url: 'https://www.youtube.com/watch?v=6oa0EO7qQt4',
  },
  {
    id: 'ufgY7xOq2yo',
    title: 'Ironlung Detailed Explanation for Device Owners (English)',
    duration: '1:16',
    url: 'https://www.youtube.com/watch?v=ufgY7xOq2yo',
  },
  {
    id: '0GYnDedw2Ig',
    title: 'Ironlung Detailed Explanation (English)',
    duration: '0:56',
    url: 'https://www.youtube.com/watch?v=0GYnDedw2Ig',
  },
  {
    id: '_lCtX6oL7NI',
    title: 'How to Use Ironlung Device',
    duration: '0:41',
    url: 'https://www.youtube.com/watch?v=_lCtX6oL7NI',
  },
] as const;
