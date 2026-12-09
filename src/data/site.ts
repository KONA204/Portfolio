export type SocialLink = {
  label: string
  handle: string
  url: string
}

export const site = {
  name: 'Emmanuel Idowu',
  brand: 'Emmanuel',
  initials: 'EI',
  role: 'Software Engineer',
  location: 'Nigeria',
  tagline: "Emmanuel Idowu — crafting modern web experiences with code & design.",
  bio: "I'm Emmanuel Idowu, a software engineer focused on building modern web experiences while exploring UI/UX, machine learning and emerging technologies.",
  status: 'Available for opportunities',
  statusLabel: 'Available for opportunities',
  email: 'emmanuelidowu863@gmail.com',
  resumeUrl: '/resume.pdf',
  // Edit these links. Leave url empty ("") to hide a platform entirely.
  socials: {
    github: { label: 'GitHub', handle: 'KONA204', url: 'https://github.com/KONA204' },
    linkedin: { label: 'LinkedIn', handle: 'emmanuel-idowu', url: 'https://www.linkedin.com/in/emmanuel-idowu-20b896360/'},
    twitter: { label: 'X / Twitter', handle: 'loba_id', url: 'https://x.com/loba_id' },
  } satisfies Record<string, SocialLink>,
  // Contact form endpoint (e.g. Formspree). Set VITE_FORMSPREE_ENDPOINT in .env.
  contactEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined,
}

export const contactEmail = site.email
