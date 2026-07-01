import {
  PersonalInfo,
  ProfessionalInfo,
} from "./types"

import { Education } from "../education/types"
import { Certification } from "../certification/types"

export const defaultPersonalInfo: PersonalInfo = {
  fullName: "",
  email: "",
  phone: "",
  location: "",
}

export const defaultProfessionalInfo: ProfessionalInfo = {
  headline: "",
  summary: "",
  yearsOfExperience: "",
}

export const defaultEducation: Education = {
  id: "1",
  degree: "",
  institution: "",
  university: "",
  branch: "",
  cgpa: "",
  startYear: "",
  endYear: "",
}

export const defaultCertification: Certification = {
  id: "1",
  name: "",
  issuingOrganization: "",
  issueDate: "",
  expiryDate: "",
  credentialId: "",
  credentialUrl: "",
}