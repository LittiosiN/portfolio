// Fuente única de datos del CV: ../../cv.yaml (editá ahí, este archivo solo
// parsea y tipa ese contenido — no edites los datos acá).

import { load } from 'js-yaml'
import cvYamlRaw from '../../cv.yaml?raw'

export interface Job {
  id: string
  title: string
  subtitle: string
  when: string
  blurb: string
  bullets: string[]
  tags: string[]
  moreDetail?: string
}

export interface EarlyItem {
  when: string
  text: string
}

export interface Project {
  id: string
  name: string
  subtitle: string
  checks: string[]
  note?: string
}

interface CvData {
  profile: {
    name: string
    role: string
    location: string
    email: string
    linkedin: string
  }
  summary: string
  jobs: Job[]
  earlyCareer: EarlyItem[]
  projects: Project[]
  skills: Record<string, string[]>
  education: string[]
  aiWorkflow: {
    heading: string
    bullets: string[]
  }
  leadership: {
    heading: string
    bullets: string[]
  }
}

const data = load(cvYamlRaw) as CvData

export const profile = data.profile
export const summary = data.summary
export const jobs = data.jobs
export const earlyCareer = data.earlyCareer
export const projects = data.projects
export const skills = data.skills
export const education = data.education
export const aiWorkflow = data.aiWorkflow
export const leadership = data.leadership
