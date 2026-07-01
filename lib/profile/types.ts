import { Education } from "@/lib/education/types"
import { Certification } from "@/lib/certification/types"
import { Resume } from "@/lib/resume/types"

export interface PersonalInfo {
  fullName: string
  email: string
  phone: string
  location: string
}

export interface ProfessionalInfo {
  headline: string
  summary: string
  yearsOfExperience: string
}

export interface ProfileData {
  personalInfo: PersonalInfo
  professionalInfo: ProfessionalInfo
  education: Education[]
  certifications: Certification[]
  skills: string[]
  resume: Resume | null
}