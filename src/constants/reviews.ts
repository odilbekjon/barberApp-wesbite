
export interface Review {
  id: number;
  author: string;
  avatar: string;
  rating: number;
  text: string;
  date: string;
}

export const reviews: Review[] = [
  {
    id: 1,
    author: "Bobur Nazarov",
    avatar: "BN",
    rating: 5,
    text: "Juda zo'r xizmat! Aziz aka professional usta, sochimni aynan xohlaganimdek qildi. Salon toza va qulay.",
    date: "2 kun oldin",
  },
  {
    id: 2,
    author: "Dilshod Aliyev",
    avatar: "DA",
    rating: 4.5,
    text: "Online bron juda qulay ekan. Kutmay kirdim, xizmat sifati a'lo darajada. Tavsiya qilaman!",
    date: "1 hafta oldin",
  },
  {
    id: 3,
    author: "Farhod Kamolov",
    avatar: "FK",
    rating: 5,
    text: "Eng yaxshi barbershop! Vaqti o'zida, qimmatli bo'lmagan. Yana kelaman!",
    date: "2 hafta oldin",
  },
  {
    id: 4,
    author: "Sherzod Hasanov",
    avatar: "SH",
    rating: 4,
    text: "Yaxshi xizmat, lekin bir oz qimmat edi. Lekin sifat narxiga layoq.",
    date: "3 hafta oldin",
  },
  {
    id: 5,
    author: "Odil Usmonov",
    avatar: "OU",
    rating: 5,
    text: "Tavsiyalanadi! Bu salonni barcha do'stlarimga tavsiya qilaman.",
    date: "1 oy oldin",
  },
];

export const getReviewsByCount = (count: number): Review[] => {
  return reviews.slice(0, count);
};
