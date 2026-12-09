export type SkillCategory = {
  name: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    name: 'Frontend',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'],
  },
  {
    name: 'Programming',
    skills: ['JavaScript', 'Python'],
  },
  {
    name: 'Design',
    skills: ['Figma', 'Adobe Photoshop', 'UI/UX Design', 'Prototyping'],
  },
  {
    name: 'Backend & Tools',
    skills: ['WordPress', 'VS Code', 'Git', 'GitHub', 'cPanel'],
  },
  {
    name: 'Machine Learning',
    skills: ['TensorFlow', 'PyTorch', 'OpenCV', 'MediaPipe', 'CNNs', 'Siamese Networks', 'HOG', 'LBP'],
  },
  {
    name: 'Other',
    skills: ['SEO', 'Responsive Web Design', 'Website Management', 'Cloud / AWS Fundamentals'],
  },
]
