import { supabase } from "@/lib/supabase"
import { ProfileData } from "./types"

export async function loadProfile(userId: string) {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single()

  if (error) throw error

  return data
}

export async function saveProfile(
  userId: string,
  profileData: ProfileData
) {
  const { error } = await supabase
    .from("profiles")
    .upsert({
      id: userId,
      full_name: profileData.personalInfo.fullName,
      email: profileData.personalInfo.email,
      phone: profileData.personalInfo.phone,
      location: profileData.personalInfo.location,
      headline: profileData.professionalInfo.headline,
      bio: profileData.professionalInfo.summary,
      years_experience: profileData.professionalInfo.yearsOfExperience,
      profile_completion: 0,
    })

  if (error) throw error
}