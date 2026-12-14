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
    id: 'qQq6BMh3NA8',
    title: 'IronLung Device Assembly Guide | Step-by-Step Installation & Setup Tutorial',
    duration: '3:32',
    url: 'https://www.youtube.com/watch?v=qQq6BMh3NA8',
  },
  {
    id: 'vvjUVOfETUs',
    title: 'IronLung Complete Guide for Device Owners | Features, App & Device Management',
    duration: '1:10',
    url: 'https://www.youtube.com/watch?v=vvjUVOfETUs',
  },
  {
    id: 'tZUn-tXnT4Q',
    title: 'How to Add New Members to IronLung | Step-by-Step User Registration Guide',
    duration: '0:49',
    url: 'https://www.youtube.com/watch?v=tZUn-tXnT4Q',
  },
  {
    id: '_lCtX6oL7NI',
    title: 'How to Use the IronLung Device | Step-by-Step Usage & Training Guide',
    duration: '0:41',
    url: 'https://www.youtube.com/watch?v=_lCtX6oL7NI',
  },
  {
    id: 'P6O7D4SdIbE',
    title: 'IronLung Explained in Hindi | Complete Product Overview, Features & How It Works',
    duration: '0:53',
    url: 'https://www.youtube.com/watch?v=P6O7D4SdIbE',
  },
] as const;
