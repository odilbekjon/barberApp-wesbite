
export interface Master {
  id: number;
  name: string;
  specialty: string;
  avatar: string;
  rating: number;
  reviewCount: number;
  experience: number;
}

export const masters: Master[] = [
  {
    id: 1,
    name: "Aziz Karimov",
    specialty: "Senior barber",
    avatar: "AK",
    rating: 4.9,
    reviewCount: 64,
    experience: 8,
  },
  {
    id: 2,
    name: "Jasur Rahimov",
    specialty: "Barber",
    avatar: "JR",
    rating: 4.7,
    reviewCount: 42,
    experience: 5,
  },
  {
    id: 3,
    name: "Sardor Toshmatov",
    specialty: "Junior barber",
    avatar: "ST",
    rating: 4.8,
    reviewCount: 22,
    experience: 2,
  },
  {
    id: 4,
    name: "Kamola Rahimova",
    specialty: "Beauty specialist",
    avatar: "KR",
    rating: 4.9,
    reviewCount: 156,
    experience: 10,
  },
  {
    id: 5,
    name: "Nodira Usmonova",
    specialty: "Hair coloring expert",
    avatar: "NU",
    rating: 4.8,
    reviewCount: 98,
    experience: 6,
  },
  {
    id: 6,
    name: "Yasmin Davlatova",
    specialty: "Makeup artist",
    avatar: "YD",
    rating: 5.0,
    reviewCount: 34,
    experience: 3,
  },
];
