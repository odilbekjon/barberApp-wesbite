export interface Salon {
  id: number;
  name: string;
  description: string;
  logo: string;
  rating: number;
  reviewCount: number;
  services: string[];
  address: string;
  phone: string;
  telegram: string;
  distance: number;
  nextSlot: string | null;
  isAvailable: boolean;
  category: "sartaroshxona" | "salon";
  hours: string;
}

export interface Service {
  id: string;
  name: string;
  icon: React.ReactNode;
  duration: string;
  priceFrom: number;
  salonCount: number;
  popular?: boolean;
}

export interface Master {
  id: number;
  name: string;
  specialty: string;
  avatar: string;
  rating: number;
  reviewCount: number;
  experience: number;
}

export interface Review {
  id: number;
  author: string;
  avatar: string;
  rating: number;
  text: string;
  date: string;
}

export interface Booking {
  id: number;
  salonName: string;
  serviceName: string;
  masterName: string;
  date: string;
  time: string;
  duration: string;
  status: "upcoming" | "completed" | "cancelled" | "no-show";
  price: number;
}

export interface User {
  id: number;
  name: string;
  phone: string;
  avatar: string;
  email?: string;
  role: "customer" | "salon_owner" | "admin";
}

export interface SalonOwner {
  id: number;
  salonName: string;
  name: string;
  phone: string;
  email: string;
  role: "salon_owner";
}
