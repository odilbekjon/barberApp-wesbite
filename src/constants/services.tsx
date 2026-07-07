import { FiScissors } from "react-icons/fi";
import { GiRazor, GiBubbles, GiComb } from "react-icons/gi";
import {
  MdContentCut,
  MdSpa,
  MdFace,
} from "react-icons/md";
import { FaHandSparkles } from "react-icons/fa";
import { BsDropletFill } from "react-icons/bs";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface Service {
  id: string;
  name: string;
  icon: React.ReactNode;
  duration: string;
  priceFrom: number;
  salonCount: number;
  popular?: boolean;
}

export interface Category {
  id: "sartaroshxona" | "salon";
  label: string;
  emoji: string;
  color: string;
  accentColor: string;
  bgGradient: string;
  services: Service[];
}

// ─── Data ─────────────────────────────────────────────────────────────────────

export const categories: Category[] = [
  {
    id: "sartaroshxona",
    label: "Sartaroshxona",
    emoji: "✂️",
    color: "#6c63ff",
    accentColor: "#5a52e0",
    bgGradient: "from-[#6c63ff]/10 to-[#0d1b2e]/5",
    services: [
      {
        id: "soch-olish",
        name: "Soch olish",
        icon: <MdContentCut className="text-2xl" />,
        duration: "20–40 daq",
        priceFrom: 15000,
        salonCount: 48,
        popular: true,
      },
      {
        id: "soqol-olish",
        name: "Soqol olish",
        icon: <GiRazor className="text-2xl" />,
        duration: "15–30 daq",
        priceFrom: 20000,
        salonCount: 36,
        popular: true,
      },
      {
        id: "soch-yuvish",
        name: "Soch yuvish",
        icon: <BsDropletFill className="text-2xl" />,
        duration: "10–15 daq",
        priceFrom: 10000,
        salonCount: 42,
      },
      {
        id: "soch-boyash-b",
        name: "Soch bo'yash",
        icon: <GiBubbles className="text-2xl" />,
        duration: "60–90 daq",
        priceFrom: 80000,
        salonCount: 22,
      },
      {
        id: "soch-turmak-b",
        name: "Soch turmak",
        icon: <GiComb className="text-2xl" />,
        duration: "20–30 daq",
        priceFrom: 25000,
        salonCount: 30,
      },
      {
        id: "qosh-b",
        name: "Qosh shakllashtirish",
        icon: <MdFace className="text-2xl" />,
        duration: "10–20 daq",
        priceFrom: 15000,
        salonCount: 18,
      },
    ],
  },
  {
    id: "salon",
    label: "Go'zallik Saloni",
    emoji: "💅",
    color: "#00c9b1",
    accentColor: "#00a896",
    bgGradient: "from-[#00c9b1]/10 to-[#0d1b2e]/5",
    services: [
      {
        id: "soch-kesish",
        name: "Soch kesish",
        icon: <FiScissors className="text-2xl" />,
        duration: "30–60 daq",
        priceFrom: 35000,
        salonCount: 54,
        popular: true,
      },
      {
        id: "tirnoq-kesish",
        name: "Tirnoq kesish",
        icon: <MdContentCut className="text-2xl" />,
        duration: "15–20 daq",
        priceFrom: 12000,
        salonCount: 40,
      },
      {
        id: "manikur",
        name: "Manikur",
        icon: <FaHandSparkles className="text-2xl" />,
        duration: "40–60 daq",
        priceFrom: 45000,
        salonCount: 38,
        popular: true,
      },
      {
        id: "pedikyur",
        name: "Pedikyur",
        icon: <MdSpa className="text-2xl" />,
        duration: "45–70 daq",
        priceFrom: 55000,
        salonCount: 32,
      },
      {
        id: "makiyaj",
        name: "Makiyaj",
        icon: <MdFace className="text-2xl" />,
        duration: "30–60 daq",
        priceFrom: 70000,
        salonCount: 25,
      },
      {
        id: "spa",
        name: "SPA",
        icon: <MdSpa className="text-2xl" />,
        duration: "60–120 daq",
        priceFrom: 120000,
        salonCount: 15,
      },
    ],
  },
];