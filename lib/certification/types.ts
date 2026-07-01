export interface Certification {
  id?: string

  name: string

  issuingOrganization: string

  issueDate: string

  expiryDate?: string

  credentialId?: string

  credentialUrl?: string
}