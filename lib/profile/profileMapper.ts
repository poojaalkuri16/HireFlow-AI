import { ProfileData } from "./types"

export function mapDbToProfile(data: any): Partial<ProfileData> {
  return {
    personalInfo: {
      fullName: data.full_name || "",
      email: data.email || "",
      phone: data.phone || "",
      location: data.location || "",
    },

    professionalInfo: {
      headline: data.headline || "",
      summary: data.bio || "",
      yearsOfExperience: data.years_experience?.toString() || "",
    },
  }
}

export function mapProfileToDb(
  userId: string,
  profileData: ProfileData
) {
  return {
    id: userId,

    full_name: profileData.personalInfo.fullName,

    email: profileData.personalInfo.email,

    phone: profileData.personalInfo.phone,

    location: profileData.personalInfo.location,

    headline: profileData.professionalInfo.headline,

    bio: profileData.professionalInfo.summary,

    years_experience:
      profileData.professionalInfo.yearsOfExperience || null,

    profile_completion: 0,
  }
}