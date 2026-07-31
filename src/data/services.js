import { FaLaptopCode, FaServer, FaLayerGroup, FaPlug, FaMobileAlt } from 'react-icons/fa'

export const services = [
  {
    id: 'frontend-dev',
    title: 'Frontend Development',
    description: 'Interactive, pixel-accurate interfaces built with React and Tailwind CSS.',
    icon: FaLaptopCode,
  },
  {
    id: 'backend-dev',
    title: 'Backend Development',
    description: 'Reliable server-side logic and data models with Node.js and Express.',
    icon: FaServer,
  },
  {
    id: 'fullstack',
    title: 'Full Stack Web Applications',
    description: 'End-to-end apps connecting a React frontend to a MongoDB or MySQL backend.',
    icon: FaLayerGroup,
  },
  {
    id: 'rest-api',
    title: 'REST API Development',
    description: 'Clean, documented APIs with authentication and thoughtful error handling.',
    icon: FaPlug,
  },
  {
    id: 'responsive-design',
    title: 'Responsive Website Design',
    description: 'Layouts that hold up cleanly from a small phone screen to a wide desktop.',
    icon: FaMobileAlt,
  },
]
