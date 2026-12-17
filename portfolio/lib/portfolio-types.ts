import type { SiteProfileData } from "@/components/Forms/SiteProfileForm";

export type PublicProfile = SiteProfileData;

export interface PublicProject {
  id: string;
  title: string;
  slug: string;
  description: string;
  techStack: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  content: string | null;
  imageUrl: string;
  screenshots: string[];
  featured: boolean;
}

export interface PublicWork {
  id: string;
  orgName: string;
  role: string;
  startDate: string;
  endDate: string | null;
  description: string;
  location: string | null;
}
