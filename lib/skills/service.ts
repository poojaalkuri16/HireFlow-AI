import { supabase } from "@/lib/supabase"
import { Skill } from "./types"

export async function loadSkills(userId: string) {
  const { data, error } = await supabase
    .from("skills")
    .select("*")
    .eq("profile_id", userId)
    .order("created_at", { ascending: true })

  if (error) throw error

  return (
    data?.map((row) => ({
      id: row.id,
      skill: row.skill,
    })) || []
  )
}

export async function saveSkills(
  userId: string,
  skills: Skill[]
) {
  for (const item of skills) {
    const payload = {
      profile_id: userId,
      skill: item.skill,
    }

    // Check if id is a valid UUID (not a placeholder like "1")
    const isValidUUID = item.id && item.id.includes('-') && item.id.length === 36

    if (isValidUUID) {
      const { error } = await supabase
        .from("skills")
        .update(payload)
        .eq("id", item.id)

      if (error) throw error
    } else {
      const { error } = await supabase
        .from("skills")
        .insert(payload)

      if (error) throw error
    }
  }
}

export async function deleteSkill(id: string) {
  const { error } = await supabase
    .from("skills")
    .delete()
    .eq("id", id)

  if (error) throw error
}