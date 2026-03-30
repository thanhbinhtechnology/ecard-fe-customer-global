export type AppView = 
  | 'landing' 
  | 'auth' 
  | 'dashboard' 
  | 'gallery' 
  | 'editor' 
  | 'preview' 
  | 'guestbook' 
  | 'guestlist' 
  | 'pricing';

export interface Template {
  id: string;
  name: string;
  category: string[];
  style: string;
  image: string;
  isPro?: boolean;
  isNew?: boolean;
}

export interface StatCardProps {
  label: string;
  value: string | number;
  trend?: string;
  icon: string;
  color?: string;
}

export interface Invitation {
  id: string;
  title: string;
  date: string;
  views: number;
  rsvps: number;
  status: 'draft' | 'published';
}

export interface Guest {
  name: string;
  email: string;
  status: 'Attending' | 'Pending' | 'Declined';
  party: string;
  meal: string;
  date: string;
}

export interface GuestbookMessage {
  name: string;
  time: string;
  msg: string;
  status: 'pending' | 'approved';
  reply?: string;
}
