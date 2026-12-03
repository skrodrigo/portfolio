export interface Tech {
  title: string
  description: string
  image: string
}

export interface Project {
  title: string
  description: string
  image: string
  LandingPage?: string | null
  Dashboard?: string | null
  linkGithub?: string | null
  linkFigma?: string | null
  technologies: string[]
  colorBadge: string
  downloadLink?: string | null
  appStoreUrl?: string | null
  playStoreUrl?: string | null
  androidTestersUrl?: string | null
}
