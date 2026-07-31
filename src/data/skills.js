import {
  FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaGitAlt, FaGithub, FaFigma,
} from 'react-icons/fa'
import {
  SiJavascript, SiTailwindcss, SiExpress, SiMongodb, SiMysql, SiPostman, SiVite, SiJsonwebtokens,
} from 'react-icons/si'
import { TbApi, TbResize } from 'react-icons/tb'
import { VscVscode } from 'react-icons/vsc'

export const skillGroups = [
  {
    id: 'frontend',
    title: 'Frontend',
    accent: 'from-violet-400 to-blue-400',
    skills: [
      { name: 'HTML5', level: 90, icon: FaHtml5 },
      { name: 'CSS3', level: 80, icon: FaCss3Alt },
      { name: 'JavaScript (ES6+)', level: 78, icon: SiJavascript },
      { name: 'React', level: 85, icon: FaReact },
      { name: 'Tailwind CSS', level: 88, icon: SiTailwindcss },
      { name: 'Responsive Design', level: 90, icon: TbResize },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    accent: 'from-blue-400 to-cyan-400',
    skills: [
      { name: 'Node.js', level: 80, icon: FaNodeJs },
      { name: 'Express.js', level: 80, icon: SiExpress },
      { name: 'REST API', level: 85, icon: TbApi },
      { name: 'JWT Authentication', level: 78, icon: SiJsonwebtokens },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    accent: 'from-cyan-400 to-pink-400',
    skills: [
      { name: 'MongoDB', level: 83, icon: SiMongodb },
      { name: 'MySQL', level: 78, icon: SiMysql },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    accent: 'from-pink-400 to-violet-400',
    skills: [
      { name: 'Git', level: 88, icon: FaGitAlt },
      { name: 'GitHub', level: 88, icon: FaGithub },
      { name: 'Postman', level: 82, icon: SiPostman },
      { name: 'VS Code', level: 92, icon: VscVscode },
      { name: 'Vite', level: 85, icon: SiVite },
      { name: 'Figma (basic)', level: 60, icon: FaFigma },
    ],
  },
]
