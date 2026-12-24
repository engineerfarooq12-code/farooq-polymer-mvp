export type ProjectCategory =
  | "Formulation"
  | "R&D"
  | "Thesis"
  | "CAD"
  | "Procurement"
  | "Internship";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  summary: string;
  details: string;
  tags: string[];
  featured: boolean;
  created_at?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  start_date: string;
  end_date: string;
  summary: string;
  highlights: string[];
  sort_order: number;
}

export type InquiryStatus = "new" | "reviewed" | "replied";

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  company: string;
  message: string;
  status: InquiryStatus;
  created_at: string;
}

export interface ChatMessage {
  id?: string;
  session_id?: string;
  role: "user" | "assistant";
  content: string;
  model?: string | null;
  created_at?: string;
}
