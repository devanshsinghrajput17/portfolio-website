
export interface Service {
  id: string;
  title: string;
  description: string;
  number: string;
  features: string[];
  icon: string;
  featured?: boolean;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  avatar: string;
  companyLogo?: string;
  metrics?: { label: string; value: string }[];
  type: 'large' | 'medium' | 'small';
  video?: string;
  featured?: boolean;
}

export interface Project {
  id: string;
  title: string;
  category: 'ecommerce' | 'saas' | 'agency' | 'portfolio';
  thumbnail: string;
  liveUrl: string;
  tags: string[];
  results: { label: string; value: string }[];
}
