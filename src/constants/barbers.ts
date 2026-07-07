export interface Salon {
  id: number;
  name: string;
  description: string;
  logo: string; // emoji or image url
  rating: number;
  reviewCount: number;
  services: string[];
  address: string;
  phone: string;
  telegram: string;
  distance: number; // km
  nextSlot: string | null; // null = hammasi band
  isAvailable: boolean;
  category: "sartaroshxona" | "salon";
  hours?: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

export const salons: Salon[] = [
  {
    id: 1,
    name: "Prestige Barbershop",
    description: "Zamonaviy sartaroshxona. Erkaklar uchun eng yaxshi soch va soqol xizmatlari.",
    logo: "✂️",
    rating: 4.9,
    reviewCount: 128,
    services: ["Soch kesish", "Soqol olish", "Soch bo'yash", "Qoshlar"],
    address: "Chilonzor, 7-kvartal",
    phone: "+998 90 123 45 67",
    telegram: "@premiumbarber",
    distance: 0.8,
    nextSlot: "Bugun 14:30",
    isAvailable: true,
    category: "sartaroshxona",
    hours: "09:00 - 21:00",
  },
  {
    id: 2,
    name: "Beauty Lab Studio",
    description: "Ayollar uchun to'liq go'zallik xizmatlari. Professional ustalar jamoasi.",
    logo: "💄",
    rating: 4.7,
    reviewCount: 86,
    services: ["Manikur", "Pedikyur", "Makiyaj", "SPA"],
    address: "Mirzo Ulug'bek",
    phone: "+998 91 234 56 78",
    telegram: "@glamourbeauty",
    distance: 1.4,
    nextSlot: "Bugun 16:00",
    isAvailable: true,
    category: "salon",
    hours: "10:00 - 22:00",
  },
  {
    id: 3,
    name: "Style Masters",
    description: "Klassik va zamonaviy sartaroshlik san'ati. 10 yillik tajriba.",
    logo: "👑",
    rating: 4.8,
    reviewCount: 64,
    services: ["Soch kesish", "Soqol shakllashtirish", "Bosh massaji"],
    address: "Yakkasaroy",
    phone: "+998 93 345 67 89",
    telegram: "@stylesmasters",
    distance: 2.1,
    nextSlot: "Ertaga 11:00",
    isAvailable: true,
    category: "sartaroshxona",
    hours: "08:00 - 20:00",
  },
  {
    id: 4,
    name: "Glamour Beauty",
    description: "Relaksatsiya va go'zallik — bir joyda. Koreya texnologiyalari.",
    logo: "💅",
    rating: 4.6,
    reviewCount: 52,
    services: ["Gel manikur", "Pedikyur", "Spa", "Qosh dizayni"],
    address: "Shayxontohur",
    phone: "+998 94 456 78 90",
    telegram: "@glamourbeauty2",
    distance: 3.2,
    nextSlot: "Ertaga 10:00",
    isAvailable: true,
    category: "salon",
    hours: "09:00 - 21:00",
  },
  {
    id: 5,
    name: "Gentleman's Club",
    description: "Yoshlar uchun trend sartaroshxona. Fade, crop, buzz cut mutaxassislari.",
    logo: "🔥",
    rating: 4.9,
    reviewCount: 210,
    services: ["Fade", "Crop cut", "Soqol", "Brading"],
    address: "Yunusobod",
    phone: "+998 97 567 89 01",
    telegram: "@gentlemans_club",
    distance: 4.5,
    nextSlot: "Bugun 18:00",
    isAvailable: true,
    category: "sartaroshxona",
    hours: "09:00 - 22:00",
  },
  {
    id: 6,
    name: "Zen Wellness Spa",
    description: "Premium darajadagi soch va go'zallik xizmatlari. Faqat sifatli mahsulotlar.",
    logo: "✨",
    rating: 4.5,
    reviewCount: 38,
    services: ["Soch bo'yash", "Keratin", "Soch kesish", "Makiyaj"],
    address: "Sergeli",
    phone: "+998 99 678 90 12",
    telegram: "@zen_spa",
    distance: 5.7,
    nextSlot: "Ertaga 09:00",
    isAvailable: true,
    category: "salon",
    hours: "10:00 - 20:00",
  },
];