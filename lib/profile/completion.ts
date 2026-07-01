import { ProfileData } from "./types"

export function calculateCompletion(profileData: ProfileData): number {
  let score = 0

  // Personal Information (20%)
  const personalFields = Object.values(profileData.personalInfo).filter(
    (v) => v && v.trim() !== ""
  ).length

  score += (personalFields / 4) * 20

  // Professional Information (15%)
  const professionalFields = Object.values(
    profileData.professionalInfo
  ).filter((v) => v && v.trim() !== "").length

  score += (professionalFields / 3) * 15

  // Education (20%)
  if (profileData.education.length > 0) {
    const hasEducation = profileData.education.every(
      (edu) =>
        edu.degree &&
        edu.institution &&
        edu.startYear &&
        edu.endYear
    )

    if (hasEducation) score += 20
  }

  // Skills (15%)
  if (profileData.skills.length >= 3) score += 15
  else score += (profileData.skills.length / 3) * 15

  // Resume (20%)
  if (profileData.resume) score += 20

  // Certifications (10%)
  if (profileData.certifications.length > 0) score += 10

  return Math.round(score)
}

export function getMissingFields(profileData: ProfileData): string[] {
  const missing: string[] = []

  if (!profileData.personalInfo.fullName)
    missing.push("Full Name")

  if (!profileData.personalInfo.email)
    missing.push("Email")

  if (!profileData.personalInfo.phone)
    missing.push("Phone Number")

  if (!profileData.personalInfo.location)
    missing.push("Location")

  if (!profileData.professionalInfo.headline)
    missing.push("Professional Headline")

  if (!profileData.professionalInfo.summary)
    missing.push("Professional Summary")

  if (!profileData.professionalInfo.yearsOfExperience)
    missing.push("Years of Experience")

  const hasEducation = profileData.education.some(
    (edu) =>
      edu.degree &&
      edu.institution &&
      edu.startYear &&
      edu.endYear
  )

  if (!hasEducation)
    missing.push("Education")

  if (profileData.skills.length === 0)
    missing.push("Skills")

  if (!profileData.resume)
    missing.push("Resume")

  return missing
}