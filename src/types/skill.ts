export interface Skill {
  id: string;
  name: string;
  category: string;
  description: string;
  createdAt:string;
  status: 'natural' | 'needs-work' | null,
  image_url?: string | null,
  video_url?: string | null,
  gif_url: string | null
}