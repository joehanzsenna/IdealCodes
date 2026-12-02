import { Project } from '@/lib/types';

// The first 6 projects are featured on the homepage. The full list shows on /work.
export const projects: Project[] = [
  {
    id: 'movies-website',
    title: 'The Movies Website',
    description:
      'A movie discovery platform where users browse trending titles, watch trailers, search by genre, and build a personal watchlist, all powered by a live movie database.',
    category: 'Entertainment / Streaming',
    tech: ['Next.js', 'TypeScript', 'TMDB API', 'Tailwind CSS'],
    liveUrl: '#',
    color: '#2563EB',
    video: 'https://res.cloudinary.com/cexeddv2/video/upload/v1791820151/Movie-Site-Video.mp4',
  },
  {
    id: 'forever-ecommerce',
    title: 'Forever E-Commerce',
    description:
      'A full-featured fashion store with a product catalogue, cart, secure checkout, order tracking, and an admin dashboard to manage inventory and sales.',
    category: 'E-Commerce',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    liveUrl: '#',
    color: '#7c3aed',
    video: 'https://res.cloudinary.com/cexeddv2/video/upload/v1791819251/Forever-Ecommerce-Video.mp4',
  },
  {
    id: 'stream-battle',
    title: 'Stream Battle',
    description:
      'A live-streaming battle platform with smooth new-user registration, profile onboarding, and an interactive experience page where fans join and follow their favourite creators.',
    category: 'Web App / Community',
    tech: ['Next.js', 'TypeScript', 'Supabase', 'Framer Motion'],
    liveUrl: '#',
    color: '#f97316',
    video: 'https://res.cloudinary.com/cexeddv2/video/upload/v1791820346/Stream-Battle-Experience.mp4',
  },
  {
    id: 'resume-builder',
    title: 'Resume Builder',
    description:
      'A resume-building tool that lets users craft, customise, and download professional CVs from clean templates, with a live preview that updates as they type.',
    category: 'SaaS / Tool',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
    liveUrl: '#',
    color: '#10b981',
    video: 'https://res.cloudinary.com/cexeddv2/video/upload/v1791819715/Resume-Builder-Video.mp4',
  },
  {
    id: 'skin-beauty-ecommerce',
    title: 'Skin Beauty E-Commerce',
    description:
      'A stylish e-commerce platform for skin beauty products with seamless shopping, personalized recommendations, and secure checkout for a delightful online retail experience.',
    category: 'E-Commerce',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Supabase', 'Redux', 'Framer Motion'],
    liveUrl: 'https://skin-beauty-web-storefront.vercel.app/',
    color: '#0EA5E9',
    video: 'https://res.cloudinary.com/cexeddv2/video/upload/v1796176609/Screen_Recording_2026-11-22_030038.mp4',
  },
  {
    // Placeholder: update with a real project (add a `video` to show a demo reel).
    id: 'project-six',
    title: 'Personal Brand Site',
    description:
      'A personal brand site with portfolio, blog, and booking. Replace this with your own project details and demo video.',
    category: 'Personal Brand',
    tech: ['Next.js', 'TypeScript', 'Framer Motion'],
    liveUrl: '#',
    color: '#e11d48',
  },
];
