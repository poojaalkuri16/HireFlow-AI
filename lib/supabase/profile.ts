import { supabase } from "../supabase";

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  location: string;
  headline: string;
  bio: string;
  years_experience: number;
  profile_completion: number;
  created_at?: string;
  updated_at?: string;
}

/**
 * Create or update a candidate profile
 */
export async function updateProfile(profile: Partial<Profile>) {
  const { data, error } = await supabase
    .from("profiles")
    .upsert(profile)
    .select()
    .single();

  if (error) throw error;

  return data;
}

/**
 * Fetch a profile by user ID
 */
export async function getProfile(id: string) {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;

  return data;
}

/**
 * Delete a profile
 * (Useful for testing and admin tools)
 */
export async function deleteProfile(id: string) {
  const { error } = await supabase
    .from("profiles")
    .delete()
    .eq("id", id);

  if (error) throw error;
}

/**
 * Update only the profile completion percentage
 */
export async function updateProfileCompletion(
  id: string,
  completion: number
) {
  const { data, error } = await supabase
    .from("profiles")
    .update({
      profile_completion: completion,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data;
}