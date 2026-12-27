export type Experience = {
  company: string
  team: string
  title: string
  period: string
  summary: string
  responsibilities: string[]
}

export const experiences: Experience[] = [
  {
    company: 'Spectranet Limited',
    team: 'Marketing / Media & Technology',
    title: 'SIWES Intern',
    period: 'July 7, 2025 to September 29, 2025',
    summary:
      'Hands-on industry experience across website maintenance, frontend development, digital content and UI/UX during a three-month SIWES industrial placement.',
    responsibilities: [
      'Maintained and updated company website content in WordPress',
      'Implemented website changes, notifications and popups',
      'Created and modified webpages using HTML, CSS and JavaScript',
      'Built demo websites and interactive prototypes',
      'Explored UI/UX design with Figma',
      'Supported digital marketing, social media and outreach content',
      'Contributed to SEO-related website activities',
    ],
  },
]

export const education = {
  degree: 'Software Engineering',
  institution: 'Bowen University, Iwo, Osun State, Nigeria',
  graduationYear: '2026',
  coursework: [
    'Web Development',
    'Data Structures & Algorithms',
    'Software Design',
    'Database Systems',
    'Machine Learning',
    'Human–Computer Interaction',
  ],
  finalYearProject:
    'Development of a Machine Learning Model for Forensic Handwriting Verification',
}
