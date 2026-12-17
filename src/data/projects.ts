export type ProjectImage = {
  from: string
  via: string
  to: string
  glyph: string
}

export type CaseStudySection = {
  heading: string
  body: string[]
  list?: string[]
}

export type Project = {
  slug: string
  title: string
  category: string
  description: string
  longDescription: string
  technologies: string[]
  image: ProjectImage
  github?: string
  liveDemo?: string
  disclaimer?: string
  featured?: boolean
  caseStudy?: CaseStudySection[]
}

export const featuredProject: Project = {
  slug: 'forensic-handwriting-verification',
  title: 'Development of a Machine Learning Model for Forensic Handwriting Verification',
  category: 'Machine Learning · Computer Vision · Research',
  description:
    'A machine-learning system designed to help verify whether handwriting samples originate from the same writer.',
  longDescription:
    'A final-year research project that combines classical feature extraction with deep learning to answer one forensic question: do two handwriting samples belong to the same writer? The system processes, preprocesses and compares handwriting samples using a Siamese-style architecture over a dataset of 2,640 handwriting samples.',
  technologies: ['Python', 'OpenCV', 'TensorFlow', 'PyTorch', 'MediaPipe', 'CNN', 'Siamese Networks', 'HOG', 'LBP'],
  image: { from: '#1c2320', via: '#20291f', to: '#101312', glyph: 'EI' },
  featured: true,
  caseStudy: [
    {
      heading: 'Problem',
      body: [
        'Handwriting analysis is a core part of forensic investigation — used to authenticate documents, detect forgery and attribute signatures. Traditional methods rely on trained examiners and can be slow, subjective and hard to scale across large numbers of samples.',
      ],
    },
    {
      heading: 'Objective',
      body: [
        'Build a machine-learning system that takes two handwriting samples and returns a verification decision — whether the samples originate from the same writer — with clear, reproducible methodology and sensible accuracy for a research prototype.',
      ],
    },
    {
      heading: 'Methodology',
      body: [
        'The pipeline starts with preprocessing to normalize, deskew and isolate handwriting strokes. Classical descriptors (HOG and LBP) capture texture and edge structure, while a CNN learns higher-level features from the images.',
        'The system was designed around a Siamese-network style comparison: pairs of samples are passed through shared feature extractors, and the similarity of their embeddings drives the final verification decision.',
      ],
      list: [
        'Dataset: 2,640 handwriting samples',
        'Preprocessing: normalization, deskewing, stroke isolation',
        'Feature extraction: HOG, LBP, CNN embeddings',
        'Comparison: similarity analysis of learned representations',
      ],
    },
    {
      heading: 'Technology',
      body: [],
      list: ['Python', 'OpenCV', 'TensorFlow / PyTorch', 'MediaPipe', 'CNNs', 'Siamese Networks', 'HOG', 'LBP'],
    },
    {
      heading: 'System Architecture',
      body: [
        'The verification flow moves from raw input through preprocessing and feature extraction into the deep-learning model, followed by similarity analysis that produces the final verification result.',
      ],
      list: [
        'Handwriting Image',
        'Image Preprocessing',
        'Feature Extraction',
        'Deep Learning Model',
        'Similarity Analysis',
        'Verification Result',
      ],
    },
    {
      heading: 'Results',
      body: [
        'The model produced consistent verification outputs across the evaluation set, demonstrating that the combination of classical descriptors and learned representations can meaningfully separate same-writer from different-writer pairs.',
      ],
    },
    {
      heading: 'Challenges',
      body: [
        'Handwriting varies enormously across writers, writing surfaces and writing instruments. Sourcing a consistent dataset, controlling for noise and keeping preprocessing robust were the hardest parts of the project.',
      ],
    },
    {
      heading: 'Lessons Learned',
      body: [
        'The project reinforced the value of clean data pipelines, reproducible experiments and simple baselines. It also showed how combining hand-crafted features with deep learning often beats either approach alone on small, specialized datasets.',
      ],
    },
    {
      heading: 'Future Improvements',
      body: [
        'Expand the dataset, add writer-specific augmentation, evaluate against larger forensic benchmarks, and package the model behind a simple API so examiners could use it as a decision-support tool.',
      ],
    },
  ],
}

export const projects: Project[] = [
  {
    slug: 'personal-portfolio',
    title: 'Personal Portfolio',
    category: 'Frontend · Web Development',
    description:
      'Modern developer portfolio demonstrating frontend development, responsive design and restrained animation.',
    longDescription:
      'This very site. A premium dark developer portfolio built with React, TypeScript and Tailwind CSS — featuring a command palette, project case studies, and carefully tuned motion.',
    technologies: ['React', 'JavaScript', 'Tailwind CSS'],
    image: { from: '#1e2030', via: '#252840', to: '#101117', glyph: '◧' },
    github: '',
    liveDemo: '',
  },
  {
    slug: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    category: 'Web Application · Concept',
    description:
      'A modern shopping experience with product browsing, search, filtering, cart, checkout and authentication.',
    longDescription:
      'A full-featured e-commerce concept covering the complete shopping journey — browse catalogues, search and filter products, manage a cart, check out and sign in.',
    technologies: ['React', 'JavaScript', 'Tailwind CSS'],
    image: { from: '#201a26', via: '#2a2033', to: '#100e14', glyph: '◇' },
    github: '',
    liveDemo: '',
  },
  {
    slug: 'food-delivery-platform',
    title: 'Food Delivery Platform',
    category: 'Web Application · Concept',
    description:
      'A food ordering and delivery concept with restaurant discovery, browsing, cart, ordering and delivery tracking.',
    longDescription:
      'A food-ordering concept focused on the end-to-end ordering flow — discovering restaurants, building an order, and tracking delivery from kitchen to doorstep.',
    technologies: ['React', 'JavaScript', 'Tailwind CSS'],
    image: { from: '#241f17', via: '#2e2819', to: '#121009', glyph: '◉' },
    github: '',
    liveDemo: '',
  },
  {
    slug: 'kona',
    title: 'KONA',
    category: 'Business Website · Concept',
    description:
      'A business website concept focused on premium visual presentation and responsive web design.',
    longDescription:
      'A polished business website concept emphasizing strong visual hierarchy, generous spacing and fully responsive layouts across every viewport.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: { from: '#1a2520', via: '#22332a', to: '#0e1210', glyph: 'K' },
    github: '',
    liveDemo: '',
  },
  {
    slug: 'interior-design-website',
    title: 'Interior Design Website',
    category: 'Design · Frontend',
    description:
      'A visually rich website featuring large imagery, smooth scrolling, project galleries and elegant typography.',
    longDescription:
      'An image-first website concept for an interior design studio — large photography, smooth scrolling, gallery layouts and elegant, restrained typography.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: { from: '#26201d', via: '#332822', to: '#131010', glyph: '⌐' },
    github: '',
    liveDemo: '',
  },
  {
    slug: 'nike-ecommerce-concept',
    title: 'Nike-Inspired E-Commerce Concept',
    category: 'Frontend · Concept',
    description:
      'A frontend project demonstrating product cards, product selection, responsive layouts and e-commerce interactions.',
    longDescription:
      'An unofficial frontend exercise reimagining a premium footwear storefront — product cards, selection states and interactive e-commerce UI.',
    technologies: ['React', 'JavaScript', 'Tailwind CSS'],
    image: { from: '#21201a', via: '#2c2b20', to: '#121109', glyph: '✓' },
    github: '',
    liveDemo: '',
    disclaimer: 'Unofficial concept project. Not affiliated with or endorsed by Nike.',
  },
]

export function getProject(slug: string): Project | undefined {
  return getAllProjects().find((p) => p.slug === slug)
}

export function getAllProjects(): Project[] {
  return [featuredProject, ...projects]
}
