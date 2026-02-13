
export interface Slide {
  id: string;
  title: string;
  content: string[];
  imagePrompt: string;
  imageUrl?: string;
  speakerNotes: string;
  layout: 'title' | 'content-left' | 'content-right' | 'full-image';
}

export interface Presentation {
  id: string;
  topic: string;
  slides: Slide[];
}

export enum GenerationStatus {
  IDLE = 'IDLE',
  PLANNING = 'PLANNING',
  GENERATING_CONTENT = 'GENERATING_CONTENT',
  GENERATING_IMAGES = 'GENERATING_IMAGES',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}
