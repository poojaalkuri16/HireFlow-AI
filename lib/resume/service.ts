import { supabase } from "@/lib/supabase"
import { Resume } from "./types"

export async function uploadResume(userId: string, file: File): Promise<string> {
  // Validate file type
  if (file.type !== 'application/pdf') {
    throw new Error('Only PDF files are allowed')
  }

  const filePath = `${userId}/resume.pdf`

  // Upload to Supabase Storage
  const { error: uploadError } = await supabase.storage
    .from('resumes')
    .upload(filePath, file, {
      upsert: true, // Replace if file exists
      contentType: 'application/pdf',
    })

  if (uploadError) {
    throw uploadError
  }

  // Update profile with resume URL
  const { error: updateError } = await supabase
    .from('profiles')
    .update({ resume_url: filePath })
    .eq('id', userId)

  if (updateError) {
    throw updateError
  }

  return filePath
}

export async function getResume(userId: string): Promise<Resume | null> {
  // Get resume URL from profile
  const { data, error } = await supabase
    .from('profiles')
    .select('resume_url')
    .eq('id', userId)
    .single()

  if (error || !data?.resume_url) {
    return null
  }

  // Get file metadata from storage
  const { data: fileData } = await supabase.storage
    .from('resumes')
    .getPublicUrl(data.resume_url)

  return {
    file: null,
    fileName: 'resume.pdf',
    fileSize: 0,
    uploadedAt: new Date().toISOString(),
  }
}

export async function deleteResume(userId: string): Promise<void> {
  // Get resume URL from profile
  const { data } = await supabase
    .from('profiles')
    .select('resume_url')
    .eq('id', userId)
    .single()

  if (data?.resume_url) {
    // Delete from storage
    const { error: deleteError } = await supabase.storage
      .from('resumes')
      .remove([data.resume_url])

    if (deleteError) {
      throw deleteError
    }

    // Clear resume URL from profile
    const { error: updateError } = await supabase
      .from('profiles')
      .update({ resume_url: null })
      .eq('id', userId)

    if (updateError) {
      throw updateError
    }
  }
}
