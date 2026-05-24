export interface Project {
  id: string;
  title: string;
  description: string | null;
  category: 'Web App' | 'E-Commerce' | 'Landing Page' | 'Dashboard';
  thumbnail_url: string | null;
  live_url: string | null;
  tags: string[] | null;
  featured: boolean;
  created_at: string;
}

export interface Testimonial {
  id: string;
  client_name: string;
  company: string | null;
  photo_url: string | null;
  review: string;
  rating: number;
  is_active: boolean;
  created_at: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photo_url: string | null;
  linkedin_url: string | null;
  display_order: number;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  service: string | null;
  budget: string | null;
  message: string;
  status: 'new' | 'contacted' | 'converted' | 'closed';
  created_at: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  subscribed_at: string;
  is_active: boolean;
}

export interface Database {
  public: {
    Tables: {
      projects: {
        Row: Project;
        Insert: Omit<Project, 'id' | 'created_at'>;
        Update: Partial<Omit<Project, 'id'>>;
      };
      testimonials: {
        Row: Testimonial;
        Insert: Omit<Testimonial, 'id' | 'created_at'>;
        Update: Partial<Omit<Testimonial, 'id'>>;
      };
      team: {
        Row: TeamMember;
        Insert: Omit<TeamMember, 'id'>;
        Update: Partial<Omit<TeamMember, 'id'>>;
      };
      contact_submissions: {
        Row: ContactSubmission;
        Insert: Omit<ContactSubmission, 'id' | 'created_at' | 'status'>;
        Update: Partial<Omit<ContactSubmission, 'id'>>;
      };
      newsletter_subscribers: {
        Row: NewsletterSubscriber;
        Insert: Pick<NewsletterSubscriber, 'email'>;
        Update: Partial<Omit<NewsletterSubscriber, 'id'>>;
      };
    };
  };
}
