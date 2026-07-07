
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


export const bookings: Booking[] = [
  {
    id: 1,
    salonName: "Prestige Barbershop",
    serviceName: "Soch olish (premium)",
    masterName: "Aziz Karimov",
    date: "29 Aprel, 2026",
    time: "12:00",
    duration: "45 min",
    status: "upcoming",
    price: 40000,
  },
  {
    id: 2,
    salonName: "Beauty Lab Studio",
    serviceName: "SPA massaj",
    masterName: "Kamola Rahimova",
    date: "20 Aprel, 2026",
    time: "15:00",
    duration: "60 min",
    status: "completed",
    price: 120000,
  },
  {
    id: 3,
    salonName: "Style Masters",
    serviceName: "Soch bo'yash",
    masterName: "Nodira Usmonova",
    date: "15 Aprel, 2026",
    time: "10:00",
    duration: "90 min",
    status: "cancelled",
    price: 80000,
  },
  {
    id: 4,
    salonName: "Gentleman's Club",
    serviceName: "Soqol olish",
    masterName: "Jasur Rahimov",
    date: "10 Aprel, 2026",
    time: "14:00",
    duration: "20 min",
    status: "no-show",
    price: 15000,
  },
];
