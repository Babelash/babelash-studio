export type ProjectCategory = "residential" | "commercial" | "interior" | "urban" | "concept";
export type ProjectStatus = "draft" | "published";
export type PostStatus = "draft" | "published";

export type Project = {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  category: ProjectCategory;
  location: string | null;
  year: number | null;
  client: string | null;
  area: string | null;
  project_status_text: string | null;
  narrative: string | null;
  cover_image: string | null;
  gallery: string[];
  specs: Record<string, string>;
  featured: boolean;
  sort_order: number;
  status: ProjectStatus;
  created_at: string;
  updated_at: string;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string | null;
  cover_image: string | null;
  tags: string[];
  read_minutes: number;
  status: PostStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type ContactSubmission = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  project_type: string | null;
  budget_range: string | null;
  message: string;
  handled: boolean;
  created_at: string;
};

export type SiteAsset = {
  key: string;
  label: string | null;
  url: string;
  size_bytes: number | null;
  mime_type: string | null;
  updated_at: string;
};

export const CATEGORY_LABEL: Record<ProjectCategory, string> = {
  residential: "Residential",
  commercial: "Commercial",
  interior: "Interior Design",
  urban: "Urban Planning",
  concept: "Concept",
};