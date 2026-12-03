'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

type Locale = 'pt-BR' | 'en'

type Dictionary = {
  home: {
    role: string
    summary: string
    skills: string
    certifications: string
    education: string
    experience: string
    techStack: string
    projects: string
    blog: string
  }
  summary: {
    text: string
  }
  skills: {
    text: string
  }
  certifications: {
    awsTitle: string
    awsUrl: string
    aiAssistedTitle: string
    aiAssistedUrl: string
    genAiTitle: string
    genAiUrl: string
  }
  experience: {
    now: string
    sintesyTitle: string
    sintesyDescription: string
    compassTitle: string
    compassDescription: string
  }
  education: {
    bachelorsTitle: string
    bachelorsOrg: string
    technicalTitle: string
    technicalOrg: string
  }
  blog: {
    empty: string
  }
  project: {
    landingPage: string
    dashboard: string
    github: string
    figma: string
    download: string
    appStore: string
    playStore: string
    androidTesters: string
  }
}

const dictionaries: Record<Locale, Dictionary> = {
  'en': {
    home: {
      role: 'Software Engineer',
      summary: 'Summary',
      skills: 'Skills',
      certifications: 'Certifications',
      education: 'Education',
      experience: 'Experience',
      techStack: 'Tech Stack',
      projects: 'Projects',
      blog: 'Blog',
    },
    summary: {
      text: 'Software Engineer experienced in web and mobile application development across the full digital product lifecycle. Skilled in React, Next.js, TypeScript, Swift, Kotlin, and Node.js, as well as SaaS architecture, payment integrations, cloud infrastructure, and publishing apps to major stores. Specialized in AI-Assisted Development, agent orchestration, and software engineering workflow automation.',
    },
    skills: {
      text: 'React | Next.js | TypeScript | JavaScript | Astro | Tailwind CSS | Swift | Kotlin | Native iOS & Android | StoreKit | Google Play Billing | Node.js | Python | Django | Go | REST APIs | PostgreSQL | Prisma | AI-Assisted Development | LLMs | LangChain | Amazon Bedrock | Prompt Engineering | AI Agents | Multi-Agent Systems | MCPs | Skills | OpenBot | AWS | Docker | CI/CD | Git | AWS Lambda | API Gateway | Amazon S3 | EC2 | Vitest | Grafana | Prometheus | PostHog | Clean Architecture | DDD | Microservices | Design Patterns | SOLID | Scrum | Kanban',
    },
    certifications: {
      awsTitle: 'AWS Certified Cloud Practitioner',
      awsUrl:
        'https://cp.certmetrics.com/amazon/en/public/verify/credential/b09f3b267d6c43dca183f0d0f1822cee',
      aiAssistedTitle: 'AI-Assisted Certified Professional',
      aiAssistedUrl:
        'https://learning.compass.uol/admin/tool/certificate/view.php?code=2658723567JR',
      genAiTitle: 'GenAI Technical Certification',
      genAiUrl:
        'https://learning.compass.uol/admin/tool/certificate/view.php?code=4955219298JR',
    },
    experience: {
      now: 'Now',
      sintesyTitle: 'Full-Stack Developer - Sintesy',
      sintesyDescription:
        'Development and evolution of SaaS applications for web and mobile devices.\n\nModeling and implementation of scalable architectures applying Clean Architecture and Domain-Driven Design (DDD) principles.\n\nNative iOS app development using Swift.\n\nNative Android app development using Kotlin.\n\nMobile app development integrated with backend services and REST APIs.\n\nImplementation of payment and recurring subscription systems using Stripe, Apple StoreKit, and Google Play Billing.\n\nPublishing and managing apps on the App Store and Google Play via App Store Connect and Google Play Console.\n\nWeb interface development with Next.js, React, TypeScript, and Tailwind CSS.\n\nBuilding landing pages and content platforms with Astro focused on performance and SEO.\n\nImplementing SSR and SSG rendering strategies.\n\nOrchestrating AI agents and bots using OpenBot, MCPs, Skills, and Rules.\n\nApplying AI-Assisted Development across implementation, testing, and maintenance workflows.\n\nProduct analytics integration with PostHog, plus monitoring and observability with Grafana and Prometheus.\n\nCI/CD pipeline implementation and deployment on AWS infrastructure.',
      compassTitle: 'AI & ML Intern - Compass UOL',
      compassDescription:
        'Development of generative AI solutions, including intelligent chatbots with full frontend and backend integration.\n\nBuilding applications and conversational flows using Python, Node.js, and LangChain.\n\nIntegration with Large Language Models (LLMs) via Amazon Bedrock.\n\nPrompt engineering and dynamic flows for interacting with AI models.\n\nServerless automation development using AWS Lambda and API Gateway.\n\nUsing Amazon S3 for file and data storage and management.\n\nProvisioning and managing EC2 instances with containerized Docker environments.\n\nMonitoring, log management, and observability with Amazon CloudWatch.\n\nCollaborative work in agile teams participating in Scrum and Kanban ceremonies and continuous delivery.',
    },
    education: {
      bachelorsTitle: "Bachelor's in Information Systems",
      bachelorsOrg: 'UNINASSAU – Faculdade Maurício de Nassau (2023 - 2026)',
      technicalTitle: 'Technical Degree in Information Technology',
      technicalOrg: 'EEEP Antonia Nedina Onofre de Paiva (2020 - 2022)',
    },
    blog: {
      empty: 'No posts found yet. Come back soon!',
    },
    project: {
      landingPage: 'Landing Page',
      dashboard: 'Dashboard',
      github: 'Github',
      figma: 'Figma',
      download: 'Download',
      appStore: 'App Store',
      playStore: 'Google Play',
      androidTesters: 'Android Beta',
    },
  },
  'pt-BR': {
    home: {
      role: 'Engenheiro de Software',
      summary: 'Resumo',
      skills: 'Competências Técnicas',
      certifications: 'Certificações',
      education: 'Educação',
      experience: 'Experiência',
      techStack: 'Tech Stack',
      projects: 'Projetos',
      blog: 'Blog',
    },
    summary: {
      text: 'Engenheiro de Software com experiência no desenvolvimento de aplicações web e mobile, atuando em todo o ciclo de desenvolvimento de produtos digitais. Experiência com React, Next.js, TypeScript, Swift, Kotlin e Node.js, além de arquitetura de soluções SaaS, integrações de pagamento, infraestrutura cloud e publicação de aplicações nas principais lojas. Especializado em AI-Assisted Development, orquestração de agentes e automação de workflows de engenharia de software.',
    },
    skills: {
      text: 'React | Next.js | TypeScript | JavaScript | Astro | Tailwind CSS | Swift | Kotlin | iOS e Android Nativo | StoreKit | Google Play Billing | Node.js | Python | Django | Go | REST APIs | PostgreSQL | Prisma | AI-Assisted Development | LLMs | LangChain | Amazon Bedrock | Engenharia de Prompts | Agentes de IA | Multiagentes | MCPs | Skills | OpenBot | AWS | Docker | CI/CD | Git | AWS Lambda | API Gateway | Amazon S3 | EC2 | Vitest | Grafana | Prometheus | PostHog | Clean Architecture | DDD | Microserviços | Design Patterns | SOLID | Scrum | Kanban',
    },
    certifications: {
      awsTitle: 'AWS Certified Cloud Practitioner',
      awsUrl:
        'https://cp.certmetrics.com/amazon/en/public/verify/credential/b09f3b267d6c43dca183f0d0f1822cee',
      aiAssistedTitle: 'AI-Assisted Certified Professional',
      aiAssistedUrl:
        'https://learning.compass.uol/admin/tool/certificate/view.php?code=2658723567JR',
      genAiTitle: 'GenAI Technical Certification',
      genAiUrl:
        'https://learning.compass.uol/admin/tool/certificate/view.php?code=4955219298JR',
    },
    experience: {
      now: 'Atual',
      sintesyTitle: 'Desenvolvedor Full-Stack - Sintesy',
      sintesyDescription:
        'Desenvolvimento e evolução de aplicações SaaS para web e dispositivos móveis.\n\nModelagem e implementação de arquiteturas escaláveis aplicando princípios de Clean Architecture e Domain-Driven Design (DDD).\n\nDesenvolvimento de aplicações iOS nativas utilizando Swift.\n\nDesenvolvimento de aplicações Android nativas utilizando Kotlin.\n\nDesenvolvimento de aplicações mobile com integração a serviços backend e APIs REST.\n\nImplementação de sistemas de pagamentos e assinaturas recorrentes utilizando Stripe, Apple StoreKit e Google Play Billing.\n\nPublicação e gerenciamento de aplicações na App Store e Google Play, utilizando App Store Connect e Google Play Console.\n\nDesenvolvimento de interfaces web com Next.js, React, TypeScript e Tailwind CSS.\n\nDesenvolvimento de landing pages e plataformas de conteúdo com Astro, com foco em performance e SEO.\n\nImplementação de estratégias de renderização SSR e SSG.\n\nOrquestração de agentes de IA e bots utilizando OpenBot, MCPs, Skills e Rules.\n\nAplicação de AI-Assisted Development em diferentes etapas do ciclo de desenvolvimento, incluindo implementação, testes e manutenção.\n\nIntegração de analytics de produto com PostHog, monitoramento e observabilidade com Grafana e Prometheus.\n\nImplementação de pipelines CI/CD e deploy em infraestrutura AWS.',
      compassTitle: 'Estagiário em Inteligência Artificial e Machine Learning - Compass UOL',
      compassDescription:
        'Desenvolvimento de soluções de IA generativa, incluindo chatbots inteligentes com integração entre frontend e backend.\n\nConstrução de aplicações e fluxos conversacionais utilizando Python, Node.js e LangChain.\n\nIntegração com modelos de linguagem (LLMs) por meio do Amazon Bedrock.\n\nEngenharia de prompts e construção de fluxos dinâmicos para interação com modelos de IA.\n\nDesenvolvimento de automações serverless utilizando AWS Lambda e API Gateway.\n\nUtilização do Amazon S3 para armazenamento e gerenciamento de arquivos e dados.\n\nProvisionamento e gerenciamento de instâncias EC2, com configuração de ambientes conteinerizados utilizando Docker.\n\nImplementação de monitoramento, gerenciamento de logs e observabilidade com Amazon CloudWatch.\n\nDesenvolvimento colaborativo em equipes ágeis, com participação em cerimônias Scrum, Kanban e entregas contínuas.',
    },
    education: {
      bachelorsTitle: 'Bacharelado em Sistemas de Informação',
      bachelorsOrg: 'UNINASSAU – Faculdade Maurício de Nassau (2023 - 2026)',
      technicalTitle: 'Técnico em Informática',
      technicalOrg: 'EEEP Antonia Nedina Onofre de Paiva (2020 - 2022)',
    },
    blog: {
      empty: 'Nenhum post encontrado ainda. Volte em breve!',
    },
    project: {
      landingPage: 'Landing Page',
      dashboard: 'Dashboard',
      github: 'Github',
      figma: 'Figma',
      download: 'Download',
      appStore: 'App Store',
      playStore: 'Google Play',
      androidTesters: 'Testar no Android',
    },
  },
}

type LanguageContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  toggleLocale: () => void
  t: Dictionary
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en'
  const stored = window.localStorage.getItem('locale')
  if (stored === 'pt-BR' || stored === 'en') return stored

  const languages = window.navigator.languages?.length
    ? window.navigator.languages
    : [window.navigator.language]

  const normalized = languages
    .filter(Boolean)
    .map(l => l.toLowerCase())

  if (normalized.some(l => l.startsWith('pt'))) return 'pt-BR'
  return 'en'
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en')

  useEffect(() => {
    const initial = getInitialLocale()
    setLocaleState(initial)
    document.documentElement.lang = initial
  }, [])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    try {
      window.localStorage.setItem('locale', next)
    } catch {
      // ignore
    }
    document.documentElement.lang = next
  }, [])

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'en' ? 'pt-BR' : 'en')
  }, [locale, setLocale])

  const value = useMemo<LanguageContextValue>(() => {
    return { locale, setLocale, toggleLocale, t: dictionaries[locale] }
  }, [locale, setLocale, toggleLocale])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useI18n() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useI18n must be used within LanguageProvider')
  }
  return ctx
}
