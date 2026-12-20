export type UserRole = "owner" | "student";
export interface AppUser {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt?: string;
}
export interface ResearchProject {
  id: string;
  title: string;
  subject: string;
  topic: string;
  stage: string;
  ownerUid: string;
  memberUids: string[];
  description: string;
  status: "draft" | "in_progress" | "submitted";
  createdAt: string;
  updatedAt: string;
}
