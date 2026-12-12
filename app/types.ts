import { LucideIcon } from 'lucide-react'

export type YearMonth =
  | {
      year: number
      month: number
    }
  | 'current'

export type Role = {
  title: string
  start: YearMonth
  end: YearMonth
  description?: string
}

export type Experience = {
  company: string
  description: string
  /** Newest first. */
  roles: [Role, ...Role[]]
  skills: string[]
}

export type Education = {
  title: string
  institution?: string
  description?: string
  year: number
  skills?: string[]
}

export type IconName = 'check' | 'linkedin' | 'github' | 'email' | 'phone'

export type ContactItem = {
  link: string
  text: string
  icon: LucideIcon
}
