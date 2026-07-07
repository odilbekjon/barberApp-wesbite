import { useState } from "react";
import { FiSearch, FiMapPin, FiChevronDown } from "react-icons/fi";
import { HiScissors } from "react-icons/hi";
import { MdStar } from "react-icons/md";
import { BsCalendarCheck, BsPeopleFill } from "react-icons/bs";

const cities = [
  "Toshkent",
  "Samarqand",
  "Buxoro",
  "Namangan",
  "Andijon",
  "Farg'ona",
];

const stats = [
  { value: "500+", label: "Salonlar", icon: <HiScissors /> },
  { value: "2,000+", label: "Ustalar", icon: <BsPeopleFill /> },
  { value: "50,000+", label: "Bronlar", icon: <BsCalendarCheck /> },
  { value: "4.8", label: "O'rtacha reyting", icon: <MdStar /> },
];

export default function Hero() {

  const [query, setQuery] = useState("");
  const [city, setCity] = useState("Toshkent");
  const [cityOpen, setCityOpen] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0d1b2e]">
      
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 py-20 flex flex-col items-center text-center gap-8">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00c9b1]/30 bg-[#00c9b1]/10 text-[#00c9b1] text-sm font-medium tracking-wide">
          <span className="w-2 h-2 rounded-full bg-[#00c9b1] animate-pulse" />
          O'zbekistondagi #1 salon platformasi
        </div>

        
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
            Eng yaxshi salonlarga
          </h1>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
            <span className="text-[#00c9b1]">online navbat</span>{" "}
            <span className="text-white">oling</span>
          </h2>
        </div>

        <p className="text-[#8fa8c8] text-base sm:text-lg max-w-xl leading-relaxed">
          Sartaroshxona va go'zallik salonlarini toping, xizmatlarni tanlang va
          bir necha bosqichda navbatingizni band qiling.{" "}
          <span className="text-white font-medium">Hech qanday kutish yo'q!</span>
        </p>

        {/* Search bar */}
        <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl flex flex-col sm:flex-row overflow-visible relative">
          {/* Search input */}
          <div className="flex items-center gap-3 flex-1 px-5 py-4 border-b sm:border-b-0 sm:border-r border-gray-100">
            <FiSearch className="text-gray-400 text-xl shrink-0" />
            <input
              type="text"
              placeholder="Salon yoki xizmat nomini kiriting..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full text-gray-700 placeholder-gray-400 text-sm outline-none bg-transparent"
            />
          </div>

          {/* City selector */}
          <div className="relative">
            <button
              onClick={() => setCityOpen(!cityOpen)}
              className="flex items-center gap-2 px-5 py-4 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors w-full sm:w-auto whitespace-nowrap"
            >
              <FiMapPin className="text-[#6c63ff] text-base" />
              {city}
              <FiChevronDown
                className={`text-gray-400 text-sm transition-transform ${cityOpen ? "rotate-180" : ""}`}
              />
            </button>
            {cityOpen && (
              <div className="absolute top-full left-0 mt-1 w-44 bg-white border border-gray-100 rounded-xl shadow-xl z-50 overflow-hidden">
                {cities.map((c) => (
                  <button
                    key={c}
                    onClick={() => {
                      setCity(c);
                      setCityOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm hover:bg-[#00c9b1]/10 hover:text-[#00c9b1] transition-colors ${
                      city === c
                        ? "bg-[#00c9b1]/10 text-[#00c9b1] font-semibold"
                        : "text-gray-600"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Search button */}
          <button className="flex items-center justify-center gap-2 px-6 py-4 bg-[#6c63ff] hover:bg-[#5a52e0] text-white font-semibold text-sm rounded-b-2xl sm:rounded-b-none sm:rounded-r-2xl transition-colors">
            <FiSearch className="text-base" />
            Qidirish
          </button>
        </div>

        {/* Popular tags */}
        <div className="flex flex-wrap justify-center gap-2 text-sm">
          <span className="text-[#8fa8c8]">Mashhur:</span>
          {["Soch kesish", "Soqol olish", "Manikur", "Pedikyur", "Makiyaj"].map(
            (tag) => (
              <button
                key={tag}
                className="px-3 py-1 rounded-full border border-white/10 text-[#8fa8c8] hover:border-[#00c9b1]/50 hover:text-[#00c9b1] transition-colors"
              >
                {tag}
              </button>
            )
          )}
        </div>

        {/* Stats */}
        <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-1.5 p-4 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors"
            >
              <span className="text-[#00c9b1] text-xl">{stat.icon}</span>
              <span className="text-2xl sm:text-3xl font-extrabold text-[#00c9b1]">
                {stat.value}
              </span>
              <span className="text-[#8fa8c8] text-xs sm:text-sm">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}