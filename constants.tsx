
import React from 'react';
import { 
  Code2, 
  Layout, 
  Globe, 
  Terminal, 
  Cpu,
  Smartphone,
  BookOpen,
  Rocket,
  Lightbulb
} from 'lucide-react';
import { Skill, Project, JourneyStep } from './types';

export const SKILLS: Skill[] = [
  { name: 'HTML', icon: <Layout size={20} />, status: 'Asosiy' },
  { name: 'CSS', icon: <Smartphone size={20} />, status: 'Asosiy' },
  { name: 'JavaScript', icon: <Code2 size={20} />, status: 'Asosiy' },
  { name: 'React', icon: <Globe size={20} />, status: 'O\'rganilmoqda' },
  { name: 'TypeScript', icon: <Cpu size={20} />, status: 'O\'rganilmoqda' },
  { name: 'Node.js', icon: <Terminal size={20} />, status: 'O\'rganilmoqda' },
  { name: 'Next.js', icon: <Rocket size={20} />, status: 'O\'rganilmoqda' },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'CarForSale',
    description: 'CarForSale” – bu to‘liq ishlaydigan avtomobil savdosi platformasi. Saytda foydalanuvchilar ro‘yxatdan o‘tib, profil yaratishi, turli kategoriyalardagi mashinalarni ko‘rishi va xarid qilishi mumkin. Har bir mashina o‘zining batafsil sahifasiga ega bo‘lib, foydalanuvchi to‘lovni HUMO, UZCARD yoki VISA orqali amalga oshirishi mumkin. Loyihada avtorizatsiya, foydalanuvchi profili, savat va to‘lov tizimi kabi professional funksiyalar joriy etilgan.',
    tags: ['React', 'Tailwind CSS', 'Framer Motion'],
    imageUrl: 'https://t4.ftcdn.net/jpg/16/92/82/99/360_F_1692829946_fNmQg132vVVdLRsjGZLhaHNzXzM4YeSc.jpg',
    link: 'https://zeta-cars.vercel.app/',
  },
  {
    id: '2',
    title: 'Movie Website',
    description: 'Kinolar ro\'yxatini ko\'rish va qidirish imkonini beruvchi Frontend ilova.',
    tags: ['JavaScript', 'HTML/CSS', 'API'],
    imageUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=800',
    link: 'https://i-tv-uz.vercel.app/',
  },
  {
    id: '3',
    title: 'Landing Page Design',
    description: 'Mahsulot yoki xizmat uchun chiroyli va moslashuvchan (responsive) bir sahifali veb-sayt.',
    tags: ['HTML', 'CSS', 'BEM'],
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    link: 'https://estate-flow-peach.vercel.app/',
  },
  {
    id: '4',
    title: 'Interactive JS App',
    description: 'Foydalanuvchi bilan interaktiv muloqot qiluvchi kichik JavaScript loyihasi.',
    tags: ['JavaScript', 'DOM Manipulation'],
    imageUrl: 'https://images.unsplash.com/photo-1551033406-611cf9a28f67?auto=format&fit=crop&q=80&w=800',
    link: '#',
  },
];

export const JOURNEY: JourneyStep[] = [
  {
    title: 'Nazariy Bilimlar',
    description: 'Men Frontend dasturlashni mustaqil va turli onlayn kurslar orqali qunt bilan o‘rganib kelmoqdaman.',
    icon: <BookOpen size={24} />,
  },
  {
    title: 'Amaliy Mashg\'ulotlar',
    description: 'O\'rgangan bilimlarimni kichik va o\'rta hajmdagi amaliy loyihalar orqali mustahkamlayman.',
    icon: <Lightbulb size={24} />,
  },
  {
    title: 'Katta Maqsadlar',
    description: 'Frontend yo‘nalishida professional bo‘lish va zamonaviy yechimlar yaratishni maqsad qilganman.',
    icon: <Rocket size={24} />,
  },
];
