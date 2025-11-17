export interface Course {
  id: string;
  name: string;
  slug: string;
  type: 'presencial' | 'ead';
  duration: string;
  description: string;
  shortDescription: string;
  content: string[];
  benefits: string[];
  price: number;
  workload: string;
  imageUrl?: string;
  isFeatured: boolean;
}

export interface Lead {
  name: string;
  phone: string;
  whatsapp?: string;
  email?: string;
  courseInterest?: string;
  preference?: 'presencial' | 'ead' | 'both';
  preferredContactTime?: string;
  leadType: 'simulator' | 'contact' | 'enrollment';
}

export interface Testimonial {
  id: string;
  studentName: string;
  courseTaken: string;
  testimonial: string;
  rating: number;
}
