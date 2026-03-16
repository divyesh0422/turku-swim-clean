export interface Course {
  id: number;
  icon: string;
  title: string;
  description: string;
  ageGroup: string;
  duration: string;
}

export interface Pool {
  id: number;
  name: string;
  address: string;
  city: string;
  type: string;
  image: string;
  lat: number;
  lng: number;
}

export interface Testimonial {
  id: number;
  name: string;
  avatar: string;
  rating: number;
  text: string;
  timeAgo: string;
  source: "google";
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface NavLink {
  label: string;
  href: string;
}
