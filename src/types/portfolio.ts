export interface Contact {
  email: string
  phone: string
  github: string
  website?: string
}

export interface Education {
  school: string
  degree: string
  start: string
  end: string
  gpa?: string
  credits?: number
  coursework?: string[]
}

export interface Experience {
  role: string
  company: string
  start: string
  end: string
  description: string
  tech?: string[]
}

export interface Project {
  name: string
  date?: string
  description: string
  highlights?: string[]
  tech?: string[]
  repo?: string
  image?: string
}

export interface Award {
  title: string
  detail: string
  image?: string
}

export interface SpokenLanguage {
  language: string
  level: string
}

export interface Skills {
  languages: string[]
  frameworks: string[]
  backendAndData: string[]
  tools: string[]
}

export interface Portfolio {
  name: string
  nickname: string
  title: string
  location?: string
  summary: string
  contact: Contact
  education: Education[]
  experience: Experience[]
  projects: Project[]
  skills: Skills
  awards: Award[]
  spokenLanguages: SpokenLanguage[]
}
