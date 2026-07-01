'use client'

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react'

import { supabase } from '@/lib/supabase'

import {
  ProfileData,
  PersonalInfo,
  ProfessionalInfo,
} from "./profile/types"

import { Education } from "./education/types"

import { Certification } from "./certification/types"

import { Resume } from "./resume/types"

import {
  defaultPersonalInfo,
  defaultProfessionalInfo,
  defaultEducation,
  defaultCertification,
} from './profile/defaults'

import {
  calculateCompletion,
  getMissingFields,
} from './profile/completion'

import {
  loadProfile,
  saveProfile as saveProfileService,
} from './profile/service'

import {
  loadEducations,
  saveEducations,
} from "@/lib/education/service"

import {
  loadCertifications,
  saveCertifications,
} from "@/lib/certification/service"

import {
  loadSkills,
  saveSkills,
} from "@/lib/skills/service"

import {
  getResume,
  uploadResume,
} from "@/lib/resume/service"

interface ProfileContextType {
  profileData: ProfileData

  updatePersonalInfo: (info: Partial<PersonalInfo>) => void

  updateProfessionalInfo: (
    info: Partial<ProfessionalInfo>
  ) => void

  addEducation: (
    education: Omit<Education, 'id'>
  ) => void

  updateEducation: (
    id: string,
    education: Partial<Education>
  ) => void

  removeEducation: (id: string) => void

  addCertification: (
    certification: Omit<Certification, 'id'>
  ) => void

  updateCertification: (
    id: string,
    certification: Partial<Certification>
  ) => void

  removeCertification: (id: string) => void

  addSkill: (skill: string) => void

  removeSkill: (skill: string) => void

  setResume: (resume: Resume | null) => void

  calculateCompletion: () => number

  getMissingFields: () => string[]

  saveProfile: () => Promise<void>
}

const ProfileContext = createContext<
  ProfileContextType | undefined
>(undefined)

export function ProfileProvider({
  children,
}: {
  children: ReactNode
}) {
  const [profileData, setProfileData] =
    useState<ProfileData>({
      personalInfo: defaultPersonalInfo,

      professionalInfo:
        defaultProfessionalInfo,

      education: [defaultEducation],

      certifications: [defaultCertification],

      skills: [],

      resume: null,
    })

  useEffect(() => {
    async function fetchProfile() {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) return

      try {
        const data = await loadProfile(user.id)
        const educations = await loadEducations(user.id)
        const certifications = await loadCertifications(user.id)
        const skills = await loadSkills(user.id)
        const resume = await getResume(user.id)

        if (!data) return

        setProfileData((prev) => ({
          ...prev,

          education: educations.length > 0 ? educations : [defaultEducation],

          certifications: certifications.length > 0 ? certifications : [defaultCertification],

          skills: [...new Set(skills.map(s => s.skill))],

          resume: resume,

          personalInfo: {
            fullName: data.full_name || '',
            email: data.email || '',
            phone: data.phone || '',
            location: data.location || '',
          },

          professionalInfo: {
            headline: data.headline || '',
            summary: data.bio || '',
            yearsOfExperience:
              data.years_experience?.toString() || '',
          },
        }))
      } catch (err) {
        console.error(err)
      }
    }

    fetchProfile()
  }, [])

  const updatePersonalInfo = (
    info: Partial<PersonalInfo>
  ) => {
    setProfileData((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        ...info,
      },
    }))
  }

  const updateProfessionalInfo = (
    info: Partial<ProfessionalInfo>
  ) => {
    setProfileData((prev) => ({
      ...prev,
      professionalInfo: {
        ...prev.professionalInfo,
        ...info,
      },
    }))
  }

  const addEducation = (
    education: Omit<Education, 'id'>
  ) => {
    setProfileData((prev) => ({
      ...prev,

      education: [
        ...prev.education,
        {
          ...education,
          id: Date.now().toString(),
        },
      ],
    }))
  }

  const updateEducation = (
    id: string,
    education: Partial<Education>
  ) => {
    setProfileData((prev) => ({
      ...prev,

      education: prev.education.map((edu) =>
        edu.id === id
          ? {
              ...edu,
              ...education,
            }
          : edu
      ),
    }))
  }

  const removeEducation = (id: string) => {
    setProfileData((prev) => {
      const filtered = prev.education.filter(
        (edu) => edu.id !== id
      )
      
      // Always keep at least one education entry
      if (filtered.length === 0) {
        return prev
      }
      
      return {
        ...prev,
        education: filtered,
      }
    })
  }

  const addCertification = (
    certification: Omit<Certification, 'id'>
  ) => {
    setProfileData((prev) => ({
      ...prev,

      certifications: [
        ...prev.certifications,
        {
          ...certification,
          id: Date.now().toString(),
        },
      ],
    }))
  }
    const updateCertification = (
    id: string,
    certification: Partial<Certification>
  ) => {
    setProfileData((prev) => ({
      ...prev,
      certifications: prev.certifications.map((cert) =>
        cert.id === id
          ? {
              ...cert,
              ...certification,
            }
          : cert
      ),
    }))
  }

  const removeCertification = (id: string) => {
    setProfileData((prev) => {
      const filtered = prev.certifications.filter(
        (cert) => cert.id !== id
      )
      
      // Always keep at least one certification entry
      if (filtered.length === 0) {
        return prev
      }
      
      return {
        ...prev,
        certifications: filtered,
      }
    })
  }

  const addSkill = (skill: string) => {
    const trimmedSkill = skill.trim()

    if (!trimmedSkill) return

    setProfileData((prev) => {
      const normalizedSkill =
        trimmedSkill.charAt(0).toUpperCase() +
        trimmedSkill.slice(1).toLowerCase()

      const exists = prev.skills.some(
        (s) =>
          s.toLowerCase() ===
          normalizedSkill.toLowerCase()
      )

      if (exists) return prev

      return {
        ...prev,
        skills: [...prev.skills, normalizedSkill],
      }
    })
  }

  const removeSkill = (skill: string) => {
    setProfileData((prev) => ({
      ...prev,
      skills: prev.skills.filter(
        (s) => s !== skill
      ),
    }))
  }

  const setResume = (
    resume: Resume | null
  ) => {
    setProfileData((prev) => ({
      ...prev,
      resume,
    }))
  }

  const handleSaveProfile = async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        alert("No authenticated user found.")
        return
      }

      try {
        await saveProfileService(
          user.id,
          profileData
        )
      } catch (err) {
        console.error("Error saving profile data:", err)
        throw err
      }

      try {
        await saveEducations(
         user.id,
          profileData.education
        )
      } catch (err) {
        console.error("Error saving educations:", err)
        throw err
      }

      try {
        await saveCertifications(
          user.id,
          profileData.certifications
        )
      } catch (err) {
        console.error("Error saving certifications:", err)
        throw err
      }

      if (profileData.skills.length > 0) {
        try {
          await saveSkills(
            user.id,
            [...new Set(profileData.skills)].map(skill => ({ skill }))
          )
        } catch (err) {
          console.error("Error saving skills:", err)
          throw err
        }
      }

      // Upload resume if a new file was selected
      if (profileData.resume?.file) {
        try {
          await uploadResume(user.id, profileData.resume.file)
        } catch (err) {
          console.error("Error uploading resume:", err)
          throw err
        }
      }

      // Reload educations to get real UUIDs from Supabase
      try {
        const reloadedEducations = await loadEducations(user.id)
        setProfileData((prev) => ({
          ...prev,
          education: reloadedEducations.length > 0 ? reloadedEducations : [defaultEducation],
        }))
      } catch (err) {
        console.error("Error reloading educations:", err)
      }

      // Reload certifications to get real UUIDs from Supabase
      try {
        const reloadedCertifications = await loadCertifications(user.id)
        setProfileData((prev) => ({
          ...prev,
          certifications: reloadedCertifications.length > 0 ? reloadedCertifications : [defaultCertification],
        }))
      } catch (err) {
        console.error("Error reloading certifications:", err)
      }

      // Reload skills to get real UUIDs from Supabase
      try {
        const reloadedSkills = await loadSkills(user.id)
        setProfileData((prev) => ({
          ...prev,
          skills: reloadedSkills.map(s => s.skill),
        }))
      } catch (err) {
        console.error("Error reloading skills:", err)
      }

      // Reload resume to get updated state
      try {
        const reloadedResume = await getResume(user.id)
        setProfileData((prev) => ({
          ...prev,
          resume: reloadedResume,
        }))
      } catch (err) {
        console.error("Error reloading resume:", err)
      }

      alert("Profile saved successfully.")
    } catch (err) {
      console.error("Error saving profile:", err)
      alert("Failed to save profile.")
    }
  }

  return (
    <ProfileContext.Provider
      value={{
        profileData,

        updatePersonalInfo,

        updateProfessionalInfo,

        addEducation,

        updateEducation,

        removeEducation,

        addCertification,

        updateCertification,

        removeCertification,

        addSkill,

        removeSkill,

        setResume,

        calculateCompletion: () =>
          calculateCompletion(profileData),

        getMissingFields: () =>
          getMissingFields(profileData),

        saveProfile: handleSaveProfile,
      }}
    >
      {children}
    </ProfileContext.Provider>
  )
}

export function useProfile() {
  const context = useContext(ProfileContext)

  if (!context) {
    throw new Error(
      "useProfile must be used within a ProfileProvider"
    )
  }

  return context
}