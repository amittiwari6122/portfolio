import { projects } from './projects'
export const skills = {
  java: { name: 'Java', icon: 'java', aliases: ['Java', 'Core Java'], description: 'Object-oriented language I use for application logic, desktop apps backed by MySQL, and OpenCV work. Core Java certified at DISHA Computer Institute (90%).', level: '' },
  c: { name: 'C', icon: 'c', aliases: ['C'], description: 'Programming in C course at DISHA Computer Institute (97.5%, together with C++).', level: 'Certified' },
  cpp: { name: 'C++', icon: 'cpp', aliases: ['C++'], description: 'Advanced C++ Training at Spoken Tutorial, IIT Bombay (95%).', level: 'Certified' },
  python: { name: 'Python', icon: 'python', aliases: ['Python'], description: 'The language behind the Flask backend of Thread Shield. Python Training completed at Spoken Tutorial, IIT Bombay.', level: '' },
  javascript: { name: 'JavaScript', icon: 'javascript', aliases: ['JavaScript'], description: 'The language behind my interactive front ends and Node.js servers.', level: '' },
  sql: { name: 'SQL', icon: 'sql', aliases: ['SQL', 'MySQL', 'PostgreSQL'], description: 'Querying, filtering and modelling relational data.', level: '' },

  html: { name: 'HTML', icon: 'html', aliases: ['HTML'], description: 'Semantic, accessible page structure.', level: '' },
  css: { name: 'CSS', icon: 'css', aliases: ['CSS'], description: 'Layout, responsive design and motion.', level: '' },
  react: { name: 'React', icon: 'react', aliases: ['React'], description: 'Component-based interfaces with state and hooks.', level: '' },
  vite: { name: 'Vite', icon: 'vite', aliases: ['Vite'], description: 'Fast build tool and dev server for React front ends.', level: 'Working knowledge' },

  node: { name: 'Node.js', icon: 'node', aliases: ['Node.js'], description: 'Server-side JavaScript for building APIs.', level: '' },
  express: { name: 'Express.js', icon: 'express', aliases: ['Express.js'], description: 'Routing, middleware and REST endpoints on top of Node.js.', level: '' },
  flask: { name: 'Flask', icon: 'flask', aliases: ['Flask'], description: 'Python micro-framework used for the Thread Shield backend.', level: '' },
  rest: { name: 'REST APIs', icon: 'rest', aliases: ['REST APIs'], description: 'Designing and consuming HTTP endpoints between client and server.', level: '' },
  jwt: { name: 'JWT Auth', icon: 'jwt', aliases: ['JWT'], description: 'Token-based login and protected routes.', level: '' },
  socketio: { name: 'Socket.IO', icon: 'socketio', aliases: ['Socket.IO'], description: 'Real-time events for chat, typing indicators and video calling.', level: '' },

  mysql: { name: 'MySQL', icon: 'mysql', aliases: ['MySQL'], description: 'Relational schemas, queries and joins for application data.', level: '' },
  postgres: { name: 'PostgreSQL', icon: 'postgres', aliases: ['PostgreSQL'], description: 'Relational database with a rich SQL feature set.', level: '' },
  mongodb: { name: 'MongoDB', icon: 'mongodb', aliases: ['MongoDB'], description: 'Document database for flexible, JSON-like data, hosted on MongoDB Atlas.', level: '' },

  git: { name: 'Git', icon: 'git', aliases: ['Git'], description: 'Version control: branches, commits and history.', level: '' },
  github: { name: 'GitHub', icon: 'github', aliases: ['GitHub'], description: 'Hosting repositories and sharing code.', level: '' },
  netlify: { name: 'Netlify', icon: 'netlify', aliases: ['Netlify'], description: 'Hosting for my React front ends.', level: '' },
  render: { name: 'Render', icon: 'render', aliases: ['Render'], description: 'Hosting for my Node.js backends.', level: '' },
  androidstudio: { name: 'Android Studio', icon: 'androidstudio', aliases: ['Android Studio'], description: 'IDE used to build the Thread Shield Android app.', level: '' },
  opencv: { name: 'OpenCV', icon: 'opencv', aliases: ['OpenCV'], description: 'Real-time motion and face detection with Java.', level: '' },
  virustotal: { name: 'VirusTotal API', icon: 'virustotal', aliases: ['VirusTotal API'], description: 'Threat-intelligence lookups for scanned URLs, emails and files.', level: '' },

  prompt: { name: 'Prompt Engineering', icon: 'ai', aliases: [], description: 'Writing clear, effective prompts to speed up development and problem solving.', level: 'Daily use' },
  genai: { name: 'Generative AI Tools', icon: 'ai', aliases: [], description: 'Using AI tools to move faster on development. HP LIFE: AI for Beginners.', level: 'Daily use' },
}

export const skillCategories = [
  { id: 'languages', label: 'Languages', skills: ['java', 'c', 'cpp', 'python', 'javascript', 'sql'] },
  { id: 'frontend', label: 'Frontend', skills: ['react', 'vite', 'html', 'css'] },
  { id: 'backend', label: 'Backend', skills: ['node', 'express', 'flask', 'rest', 'jwt', 'socketio'] },
  { id: 'database', label: 'Database', skills: ['mysql', 'postgres', 'mongodb'] },
  { id: 'tools', label: 'Tools', skills: ['git', 'github', 'netlify', 'render', 'androidstudio', 'opencv', 'virustotal'] },
  { id: 'ai', label: 'AI Skills', skills: ['prompt', 'genai'] },
]

/** Orbit layout for the skills visual (desktop) */
export const orbitRings = [
  { radius: 34, duration: 46, skills: ['java', 'react', 'node', 'python'] },
  { radius: 48, duration: 70, skills: ['javascript', 'mysql', 'mongodb', 'express', 'postgres', 'flask'] },
]


export const marqueeItems = ['Java', 'Python', 'JavaScript', 'React', 'Node.js', 'Express.js', 'Flask', 'MySQL', 'PostgreSQL', 'MongoDB', 'Socket.IO', 'Android', 'OpenCV', 'Git']

export function projectsUsing(key) {
  const aliases = skills[key]?.aliases || []
  return projects.filter((p) => p.tech.some((t) => aliases.includes(t)))
}

export function skillLevel(key) {
  const s = skills[key]
  if (s.level) return s.level
  const n = projectsUsing(key).length
  return n > 0 ? `Used in ${n} project${n > 1 ? 's' : ''}` : 'Working knowledge'
}

export const skillCount = Object.keys(skills).length
