import { supabase } from "@/lib/supabase"
import { Certification } from "./types"

export async function loadCertifications(userId: string) {
  const { data, error } = await supabase
    .from("certifications")
    .select("*")
    .eq("profile_id", userId)
    .order("created_at", { ascending: true })

  if (error) throw error

  return (
    data?.map((cert) => ({
      id: cert.id,
      name: cert.name,
      issuingOrganization: cert.issuing_organization,
      issueDate: cert.issue_date,
      expiryDate: cert.expiry_date || "",
      credentialId: cert.credential_id || "",
      credentialUrl: cert.credential_url || "",
    })) || []
  )
}

export async function saveCertifications(
  userId: string,
  certifications: Certification[]
) {
  for (const certification of certifications) {
    const payload = {
      profile_id: userId,
      name: certification.name,
      issuing_organization: certification.issuingOrganization,
      issue_date: certification.issueDate,
      expiry_date: certification.expiryDate || null,
      credential_id: certification.credentialId || null,
      credential_url: certification.credentialUrl || null,
    }

    // Check if id is a valid UUID (not a placeholder like "1")
    const isValidUUID = certification.id && certification.id.includes('-') && certification.id.length === 36

    if (isValidUUID) {
      const { error } = await supabase
        .from("certifications")
        .update(payload)
        .eq("id", certification.id)

      if (error) throw error
    } else {
      const { error } = await supabase
        .from("certifications")
        .insert(payload)

      if (error) throw error
    }
  }
}

export async function deleteCertification(id: string) {
  const { error } = await supabase
    .from("certifications")
    .delete()
    .eq("id", id)

  if (error) throw error
}