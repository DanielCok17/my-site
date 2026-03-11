// Data for portfolio
import {
  ExpressjsIcon,
  JavaScriptIcon,
  NestjsIcon,
  NextjsIcon,
  NodejsIcon,
  ReactIcon,
  SocketIcon,
  TailwindCSS,
  TypescriptIcon,
  LLMIcon,
  RAGIcon,
  AIIcon,
} from '../utils/icons'

// Project Data
export const projects = [
  {
    priority: 0,
    title: 'SmartLex - AI Legal Assistant',
    shortDescription:
      'AI assistant for Slovak lawyers and legal teams. 25,000+ laws, 30,000+ court decisions, 91% accuracy. Used by 150+ legal professionals across Slovakia.',
    cover: '/smartlex.png',
    livePreview: 'https://smartlex.sk/',
    type: 'AI Platform',
    siteAge: 'Live',
  },
  {
    priority: 1,
    title: 'Prebi - AI Voice Assistant',
    shortDescription:
      'AI voice assistant that answers phone calls for businesses 24/7. Handles reservations, customer inquiries, and complex routing. Rated 4.8/5 from 47 reviews.',
    cover: '/prebi.png',
    livePreview: 'https://prebi.eu/',
    type: 'AI Platform',
    siteAge: 'Live',
  },
  {
    priority: 2,
    title: 'BeRelevant - AI Visibility Platform',
    shortDescription:
      'GEO platform that helps brands monitor and optimize visibility in AI search engines like ChatGPT, Perplexity, Claude, and Gemini. 25+ optimization factors across 50+ countries.',
    cover: '/berelevant.png',
    livePreview: 'https://berelevant.now/',
    type: 'AI Platform',
    siteAge: 'Coming Q2 2026',
  },
  {
    priority: 3,
    title: 'Mladi Programatori - IT Courses for Kids',
    shortDescription:
      'Educational initiative teaching kids programming (Scratch, Python) and logical thinking. Over 1200+ children taught across Slovakia.',
    cover: '/mladiprogramatori.png',
    type: 'Education',
    livePreview: 'https://www.mladiprogramatori.sk/',
    siteAge: '4+ years',
    visitors: '1200+ children',
  },
]

// Service Data
export const serviceData = [
  {
    key: 'llm',
    icon: LLMIcon,
    title: 'LLM models',
    shortDescription: 'Implementation and integration of Large Language Models (LLM) for your projects.',
  },
  {
    key: 'rag',
    icon: RAGIcon,
    title: 'RAG',
    shortDescription: 'Retrieval-Augmented Generation: connecting AI with your data for more accurate responses.',
  },
  {
    key: 'ai',
    icon: AIIcon,
    title: 'AI',
    shortDescription: 'Custom design and development of AI solutions tailored to your needs.',
  },
  {
    key: 'js',
    icon: JavaScriptIcon,
    title: 'JavaScript Development',
    shortDescription: 'Creating dynamic and interactive web applications using JavaScript.',
  },
  {
    key: 'react',
    icon: ReactIcon,
    title: 'React.js Development',
    shortDescription: 'Building modern and responsive user interfaces with React.js.',
  },
  {
    key: 'node',
    icon: NodejsIcon,
    title: 'Node.js Backend',
    shortDescription: 'Developing scalable server-side applications using Node.js.',
  },
  {
    key: 'next',
    icon: NextjsIcon,
    title: 'Next.js Development',
    shortDescription: 'Creating server-rendered React applications with Next.js.',
  },
  {
    key: 'ts',
    icon: TypescriptIcon,
    title: 'TypeScript Development',
    shortDescription: 'Ensuring robust and maintainable code with TypeScript.',
  },
  {
    key: 'tailwind',
    icon: TailwindCSS,
    title: 'Tailwind CSS Styling',
    shortDescription: 'Designing beautiful and responsive interfaces with Tailwind CSS.',
  },
]

// Skill List
export const skillList = [
  {
    name: 'JavaScript',
    icon: JavaScriptIcon,
  },
  {
    name: 'TypeScript',
    icon: TypescriptIcon,
  },
  {
    name: 'React.js',
    icon: ReactIcon,
  },
  {
    name: 'Next.js',
    icon: NextjsIcon,
  },
  {
    name: 'Node.js',
    icon: NodejsIcon,
  },
  {
    name: 'Express.js',
    icon: ExpressjsIcon,
  },
  {
    name: 'Nest.js',
    icon: NestjsIcon,
  },
  {
    name: 'Socket.io',
    icon: SocketIcon,
  },
]

export const footerLinks = [
  { title: 'Projects', href: '#projects', key: 'projects' },
  { title: 'Contact', href: '#contact', key: 'contact' },
]

export const themes = [
  {
    name: 'Light',
    colors: ['#fff', '#0d1a3b', '#dbe3f7', '#0d1a3b', '#5565e8'],
  },
  {
    name: 'Dark',
    colors: ['#011627', '#607b96', '#0d1a3b', '#5565e8', '#18f2e5'],
  },
  {
    name: 'Aqua',
    colors: ['#b2e4e8', '#004a55', '#00c1d4', '#004a55', '#ff6f61'],
  },
  {
    name: 'Retro',
    colors: ['#fff3e0', '#6d4c41', '#ffcc80', '#5d4037', '#ffab40'],
  },
]

export const languages = ['EN', 'SK']
