import type { Project } from '@/app/types/interfaces'

type Locale = 'pt-BR' | 'en'

type ProjectLocalized = Omit<Project, 'description'> & {
  description: Record<Locale, string>
}

const projectsLocalized: ProjectLocalized[] = [
  {
    title: 'Sintesy',
    description: {
      en: 'Sintesy listens to your ideas, meetings, planning sessions and creates a continuous line of reasoning with notes, topics, checklists and much more! Optimizing your workflows by 10x.',
      'pt-BR':
        'O Sintesy escuta suas ideias, reuniões e planejamentos e cria uma linha contínua de raciocínio com notas, tópicos, checklists e muito mais. Otimizando seus fluxos de trabalho em 10x.',
    },
    image: '/sintesy.png',
    LandingPage: 'https://sintesy.me',
    Dashboard: 'https://dashboard.sintesy.me/',
    technologies: [
      'Next.js',
      'TypeScript',
      'Tailwind',
      'Shadcn',
      'Stripe',
      'Zod',
      'React Hook Form',
    ],
    colorBadge: 'bg-muted text-muted-foreground',
  },
  {
    title: 'OneTracks',
    description: {
      en: 'Offline multitrack mixer and setlist manager for bands and worship ministries. Includes individual stem faders, click and guide tracks, Pad Player, chord sheets, cloud sync, and native apps for desktop and mobile.',
      'pt-BR':
        'Mixer multitrack offline e gestor de repertório para bandas e ministérios de louvor. Conta com faders individuais por instrumento, click e guia vocal, Pad Player, cifras, sincronização em nuvem e apps nativos para desktop e mobile.',
    },
    image: '/onetracks-lp.png',
    LandingPage: 'https://onetracks.app',
    appStoreUrl: 'https://apps.apple.com/br/app/onetracks/id6829360260',
    androidTestersUrl:
      'https://chat.whatsapp.com/J05gvD5cGReDwyuRoYP47h?s=cl&p=a&iam=2',
    technologies: [
      'Next.js',
      'Flutter',
      'JUCE (C++)',
      'TypeScript',
      'Cloudflare Workers',
      'PostgreSQL',
      'Better Auth',
      'Tailwind',
    ],
    colorBadge: 'bg-muted text-muted-foreground',
  },
  {
    title: 'uloc',
    description: {
      en: 'CRM and operations platform for event equipment rental companies. Manages conflict-free booking calendars, deal pipelines with freight and event details, equipment catalogs, contracts, payments, and automated support.',
      'pt-BR':
        'CRM e plataforma de gestão para locadoras de equipamentos de eventos. Controla agenda sem conflito de datas, funil de negócios com frete e dados do evento, catálogo de equipamentos, contratos, pagamentos e atendimento automatizado.',
    },
    image: '/uloc-lp.png',
    LandingPage: 'https://uloc.com.br',
    technologies: [
      'Next.js',
      'TypeScript',
      'ElysiaJS',
      'Drizzle ORM',
      'PostgreSQL',
      'Better Auth',
      'Tailwind',
      'Shadcn',
    ],
    colorBadge: 'bg-muted text-muted-foreground',
  },
]

export function getProjects(locale: Locale): Project[] {
  return projectsLocalized.map(p => ({
    ...p,
    description: p.description[locale],
  }))
}

export const projects: Project[] = getProjects('en')
