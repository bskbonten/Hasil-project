import type { Project } from '../types/project'

// Tambah project baru dengan menyalin satu objek. liveUrl/githubUrl kosong = tombol disembunyikan.
// Bagian detail yang kosong (background, goals, challenges, solutions, screenshots) otomatis tidak ditampilkan.
export const projects: Project[] = [
  {
    id: 'cofana', title: 'COFANA', category: 'Business Website', status: 'Completed', featured: true,
    description: 'A brand website for COFANA, a coffee business, telling its story with a gallery and contact page.',
    thumbnail: '/images/cofana.jpg', technologies: ['React', 'Tailwind CSS'], liveUrl: 'https://cofana-portofolio.pages.dev/', githubUrl: '',
    overview: 'The brand website for COFANA, a coffee business I build and develop alongside my studies. It presents the brand story, a photo gallery, and ways to get in touch.',
    background: '', goals: '', features: ['Brand story and tagline', 'Gallery section', 'Contact section', 'Responsive layout'], challenges: '', solutions: '', screenshots: [],
  },
  {
    id: 'bp-propolis-store', title: 'BP Propolis Store', category: 'Business Website', status: 'Completed', featured: true,
    description: 'A company profile and product catalog for a beauty and health store, ordered through WhatsApp.',
    thumbnail: '/images/bp-propolis.jpg', technologies: ['React', 'Vite', 'Tailwind CSS'], liveUrl: 'https://thibunnabawistore.my.id/', githubUrl: '',
    overview: 'A company profile website with a lightweight product catalog. Every product opens in a detail modal and can be ordered with a prefilled WhatsApp message.',
    background: '', goals: 'Let customers browse products and order quickly without a backend or admin dashboard.',
    features: ['Product catalog with category filter and search', 'Dynamic product detail modal', 'WhatsApp ordering with prefilled message', 'Bundle pricing section', 'Products managed from a single data file'],
    challenges: '', solutions: '', screenshots: [],
  },
  {
    id: 'portofolio', title: 'Portofolio', category: 'Personal Website', status: 'Completed', featured: true,
    description: 'A personal portfolio designed like a smartphone operating system, with liquid glass interface details.',
    thumbnail: '/images/liquid-glass.jpg', technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'], liveUrl: 'https://portofolio-fm.pages.dev', githubUrl: '',
    overview: 'My personal portfolio, designed to feel like a phone OS, with a lock screen, dynamic island, dock, spotlight search, and control center.',
    background: '', goals: 'Explore interaction design and motion beyond a standard portfolio layout.',
    features: ['Lock screen with live clock and swipe to unlock', 'Interactive dynamic island', 'Spotlight search with keyboard shortcut', 'Control center with theme and motion settings'],
    challenges: '', solutions: '', screenshots: [],
  },
]

export const categories = ['All Projects', 'Business Website', 'Personal Website', 'Web Application', 'Experimental Projects'] as const
