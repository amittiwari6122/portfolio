import { projects } from './projects'
import { skillCount } from './skills'
import { experience } from './experience'


export const achievements = [
  { id: 'projects', label: 'Projects built', value: projects.length, note: 'Full-stack, Android, Java and computer vision' },
  { id: 'tech', label: 'Technologies', value: skillCount, note: 'Languages, frameworks, databases and tools' },
  { id: 'internships', label: 'Internships', value: experience.length, note: 'Java and web development at CodSoft, web support at Segen' },
  { id: 'cgpa', label: 'CGPA', value: null, glyph: '9.27', note: 'B.Tech Information Technology, G.H. Raisoni' },
]
