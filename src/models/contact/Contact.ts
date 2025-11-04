import { Contact as ContactEntity, ContactSubmission } from './types'

/**
 * Contact Model
 * Represents the Contact business entity
 */
export class Contact {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly email: string,
    public readonly message: string,
    public readonly createdAt: string,
    public readonly updatedAt: string
  ) {}

  /**
   * Create Contact from database entity
   */
  static fromEntity(entity: ContactEntity): Contact {
    return new Contact(
      entity.id,
      entity.name,
      entity.email,
      entity.message,
      entity.createdAt,
      entity.updatedAt
    )
  }

  /**
   * Create Contact from submission data
   */
  static fromSubmission(
    submission: ContactSubmission,
    id: string,
    createdAt: string,
    updatedAt: string
  ): Contact {
    return new Contact(
      id,
      submission.name,
      submission.email,
      submission.message,
      createdAt,
      updatedAt
    )
  }

  /**
   * Get display name
   */
  getDisplayName(): string {
    return this.name
  }

  /**
   * Get formatted email
   */
  getFormattedEmail(): string {
    return this.email.toLowerCase().trim()
  }
}

