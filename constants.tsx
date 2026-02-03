
import React from 'react';
import { Service, Review, Project } from './types';

export const COLORS = {
  primaryBg: '#0a0a0a',
  secondaryBg: '#1a1a1a',
  accentPrimary: '#C5FF55',
  accentSecondary: '#00f5ff',
  accentTertiary: '#a855f7',
  textPrimary: '#ffffff',
  textSecondary: '#a0a0a0',
};

export const SERVICES: Service[] = [
  {
    id: 'web-dev',
    title: 'Website Development',
    number: '01',
    description: 'Custom websites built with modern tech stack. Fast, responsive, and optimized for conversions with built-in SEO.',
    features: ['React/Next.js development', 'Mobile-first responsive design', 'SEO optimization included', 'Lightning-fast performance', 'E-commerce integration', 'Analytics setup'],
    icon: '⚡',
  },
  {
    id: 'meta-ads',
    title: 'Meta Ads Management',
    number: '02',
    description: 'High-converting Meta (Facebook & Instagram) ad campaigns with professional video ad creation. Average ROAS: 4.5x+',
    features: ['Campaign strategy & setup', 'Professional video creation', 'Advanced targeting', 'A/B testing & optimization', 'Conversion tracking', 'Weekly reports'],
    icon: '🎯',
    featured: true,
  },
  {
    id: 'smma',
    title: 'Social Media Management',
    number: '03',
    description: 'Complete social media management & growth strategy. Content creation, posting, engagement, and community building.',
    features: ['Content strategy & calendar', 'Professional content creation', 'Daily posting & scheduling', 'Community management', 'Influencer collaborations', 'Growth analytics'],
    icon: '🚀',
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Rahul Kumar',
    role: 'CEO, TechVentures India',
    text: "Devansh transformed our entire digital presence. Revenue increased 10x in just 4 months. The ROI speaks for itself.",
    rating: 5,
    avatar: 'https://picsum.photos/seed/rahul/100/100',
    type: 'large',
    featured: true,
  },
  {
    id: 'r2',
    name: 'Priya Sharma',
    role: 'Founder, StyleBox',
    text: "The Meta ads campaign exceeded all expectations. 6.3x ROAS with professional video ads that actually convert.",
    rating: 5,
    avatar: 'https://picsum.photos/seed/priya/100/100',
    metrics: [{ label: 'ROAS', value: '6.3x' }, { label: 'Revenue', value: '₹8L' }],
    type: 'medium',
  },
  {
    id: 'r3',
    name: 'Amit Patel',
    role: 'Director, GrowthLabs',
    text: "Best developer I've worked with. Website is blazing fast and looks stunning. Already seeing 3x more leads.",
    rating: 5,
    avatar: 'https://picsum.photos/seed/amit/100/100',
    type: 'medium',
  },
  {
    id: 'r4',
    name: 'Neha Reddy',
    role: 'Influencer & Coach',
    text: "Instagram growth has been insane! From 2K to 45K followers in 6 months. Engagement is consistently above 8%.",
    rating: 5,
    avatar: 'https://picsum.photos/seed/neha/100/100',
    metrics: [{ label: 'Followers', value: '45K' }, { label: 'Engagement', value: '8.2%' }],
    type: 'medium',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'FashionHub',
    category: 'ecommerce',
    thumbnail: 'https://picsum.photos/seed/fashion/800/600',
    liveUrl: '#',
    tags: ['Next.js', 'Tailwind', 'Shopify'],
    results: [{ label: 'Traffic', value: '+850%' }, { label: 'Revenue', value: '₹8L/mo' }],
  },
  {
    id: 'p2',
    title: 'SaaS Dashboard',
    category: 'saas',
    thumbnail: 'https://picsum.photos/seed/saas/800/600',
    liveUrl: '#',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    results: [{ label: 'Users', value: '50K+' }, { label: 'Uptime', value: '99.9%' }],
  },
  {
    id: 'p3',
    title: 'Luxe Agency',
    category: 'agency',
    thumbnail: 'https://picsum.photos/seed/agency/800/600',
    liveUrl: '#',
    tags: ['GSAP', 'Framer Motion', 'React'],
    results: [{ label: 'Leads', value: '+200%' }, { label: 'Load Time', value: '0.8s' }],
  },
];
