export type SkillCategory = {
  name: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    name: 'Frontend',
    skills: ['JavaScript', 'React', 'Tailwind CSS'],
  },
  {
    name: 'Design',
    skills: ['Figma', 'Adobe Photoshop', 'Prototyping'],
  },
  {
    name: 'Development Tools',
    skills: ['Git', 'GitHub', 'WordPress'],
  },
  {
    name: 'Machine Learning',
    skills: ['Python', 'OpenCV', 'TensorFlow'],
  },
]
