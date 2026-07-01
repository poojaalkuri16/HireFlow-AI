import { supabase } from "@/lib/supabase"
import { Education } from "./types"

export async function loadEducations(userId: string) {
  const { data, error } = await supabase
    .from("educations")
    .select("*")
    .eq("profile_id", userId)
    .order("created_at", { ascending: true })

  if (error) throw error

  return (
    data?.map((edu) => ({
      id: edu.id,
      degree: edu.degree,
      institution: edu.institution,
      university: edu.university || "",
      branch: edu.branch || "",
      cgpa: edu.cgpa || "",
      startYear: edu.start_year,
      endYear: edu.end_year,
    })) || []
  )
}

export async function saveEducations(
  userId: string,
  educations: Education[]
) {
  for (const education of educations) {
    const payload = {
      profile_id: userId,
      degree: education.degree,
      institution: education.institution,
      university: education.university || null,
      branch: education.branch || null,
      cgpa: education.cgpa || null,
      start_year: education.startYear,
      end_year: education.endYear,
    }

    // Check if id is a valid UUID (not a placeholder like "1")
    const isValidUUID = education.id && education.id.includes('-') && education.id.length === 36

    if (isValidUUID) {
      const { error } = await supabase
        .from("educations")
        .update(payload)
        .eq("id", education.id)

      if (error) throw error
    } else {
      const { error } = await supabase
        .from("educations")
        .insert(payload)

      if (error) throw error
    }
  }
}

export async function deleteEducation(id: string) {
  const { error } = await supabase
    .from("educations")
    .delete()
    .eq("id", id)

  if (error) throw error
}