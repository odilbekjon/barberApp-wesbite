import { useState } from "react";
import { FiMapPin, FiPhone, FiClock, FiNavigation, FiChevronRight } from "react-icons/fi";
import { MdStar, MdStarHalf, MdStarOutline } from "react-icons/md";
import { FaTelegram } from "react-icons/fa";
import { HiScissors } from "react-icons/hi";
import { BsCheckCircleFill, BsXCircleFill } from "react-icons/bs";
import { salons } from "../../constants/barbers";
import type { Salon } from "../../constants/barbers";


// ─── Star Rating ──────────────────────────────────────────────────────────────

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => {
        if (rating >= star)
          return <MdStar key={star} className="text-amber-400 text-base" />;
        if (rating >= star - 0.5)
          return <MdStarHalf key={star} className="text-amber-400 text-base" />;
        return <MdStarOutline key={star} className="text-amber-400 text-base" />;
      })}
    </div>
  );
}

// ─── Salon Card ───────────────────────────────────────────────────────────────

function SalonCard({ salon, onClick }: { salon: Salon; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className="group relative bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden"
    >
      {/* Top accent line */}
      <div
        className={`absolute top-0 left-0 right-0 h-1 ${
          salon.isAvailable
            ? "bg-gradient-to-r from-[#00c9b1] to-[#6c63ff]"
            : "bg-gray-200"
        }`}
      />

      {/* Availability badge */}
      <div className="absolute top-4 right-4 z-10">
        {salon.isAvailable ? (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 text-xs font-semibold">
            <BsCheckCircleFill className="text-xs" />
            Bo'sh navbat bor
          </span>
        ) : (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-50 border border-red-200 text-red-500 text-xs font-semibold">
            <BsXCircleFill className="text-xs" />
            Hammasi band
          </span>
        )}
      </div>

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4 pr-28">
          {/* Logo */}
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#0d1b2e] to-[#1a2f4a] flex items-center justify-center text-2xl flex-shrink-0 shadow-md">
            {salon.logo}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-[#00c9b1]/10 text-[#00c9b1]">
                {salon.category === "sartaroshxona" ? "Sartaroshxona" : "Salon"}
              </span>
            </div>
            <h3 className="font-bold text-gray-900 text-base leading-snug truncate">
              {salon.name}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <StarRating rating={salon.rating} />
              <span className="text-sm font-bold text-gray-800">{salon.rating}</span>
              <span className="text-xs text-gray-400">({salon.reviewCount} ta sharh)</span>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">
          {salon.description}
        </p>

        {/* Services */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {salon.services.slice(0, 4).map((service) => (
            <span
              key={service}
              className="px-2.5 py-1 rounded-lg bg-gray-50 border border-gray-100 text-gray-600 text-xs font-medium"
            >
              {service}
            </span>
          ))}
          {salon.services.length > 4 && (
            <span className="px-2.5 py-1 rounded-lg bg-gray-50 border border-gray-100 text-gray-400 text-xs">
              +{salon.services.length - 4}
            </span>
          )}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-50 mb-4" />

        {/* Info grid */}
        <div className="grid grid-cols-2 gap-2.5 mb-4">
          <div className="flex items-start gap-2 text-xs text-gray-500">
            <FiMapPin className="text-[#6c63ff] mt-0.5 flex-shrink-0" />
            <span className="line-clamp-2">{salon.address}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <FiNavigation className="text-[#00c9b1] flex-shrink-0" />
            <span className="font-semibold text-gray-700">{salon.distance} km</span>
            <span>uzoqda</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <FiPhone className="text-emerald-500 flex-shrink-0" />
            <span className="font-medium text-gray-700">{salon.phone}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <FaTelegram className="text-sky-500 flex-shrink-0" />
            <span className="font-medium text-sky-600">{salon.telegram}</span>
          </div>
        </div>

        {/* Next slot + CTA */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <FiClock
              className={`text-sm ${
                salon.isAvailable ? "text-[#00c9b1]" : "text-gray-300"
              }`}
            />
            <span
              className={`text-xs font-semibold ${
                salon.isAvailable ? "text-[#00c9b1]" : "text-gray-400"
              }`}
            >
              {salon.nextSlot ?? "Bo'sh vaqt yo'q"}
            </span>
          </div>
          <button
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              salon.isAvailable
                ? "bg-[#6c63ff] hover:bg-[#5a52e0] text-white shadow-md shadow-[#6c63ff]/30 group-hover:gap-2.5"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
            disabled={!salon.isAvailable}
          >
            {salon.isAvailable ? "Navbat olish" : "Band"}
            {salon.isAvailable && <FiChevronRight className="text-sm" />}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────

type FilterType = "barchasi" | "sartaroshxona" | "salon" | "bosh";

export default function Barbers() {
  const [filter, setFilter] = useState<FilterType>("barchasi");
  const [selectedSalon, setSelectedSalon] = useState<Salon | null>(null);

  const filtered = salons.filter((s) => {
    if (filter === "barchasi") return true;
    if (filter === "bosh") return s.isAvailable;
    return s.category === filter;
  });

  const filters: { key: FilterType; label: string }[] = [
    { key: "barchasi", label: "Barchasi" },
    { key: "sartaroshxona", label: "Sartaroshxonalar" },
    { key: "salon", label: "Salonlar" },
    { key: "bosh", label: "Bo'sh navbat bor" },
  ];

  return (
    <section className="bg-[#f8fafc] py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <HiScissors className="text-[#00c9b1] text-xl" />
              <span className="text-sm font-semibold text-[#00c9b1] tracking-wide uppercase">
                Yaqinroqdagilar
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0d1b2e]">
              Sizga yaqin salonlar
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              {salons.length} ta salon topildi · Toshkent
            </p>
          </div>

          {/* View all */}
          <button className="flex items-center gap-1.5 text-sm font-semibold text-[#6c63ff] hover:text-[#5a52e0] transition-colors self-start sm:self-auto">
            Barchasini ko'rish
            <FiChevronRight />
          </button>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1 scrollbar-hide">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                filter === f.key
                  ? "bg-[#0d1b2e] text-white shadow-md"
                  : "bg-white border border-gray-100 text-gray-500 hover:border-[#6c63ff]/30 hover:text-[#6c63ff]"
              }`}
            >
              {f.label}
              {f.key === "bosh" && (
                <span className="ml-1.5 px-1.5 py-0.5 rounded-full bg-emerald-500 text-white text-[10px]">
                  {salons.filter((s) => s.isAvailable).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((salon) => (
            <SalonCard
              key={salon.id}
              salon={salon}
              onClick={() => setSelectedSalon(salon)}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <HiScissors className="text-4xl mx-auto mb-3 opacity-30" />
            <p className="font-medium">Hech narsa topilmadi</p>
          </div>
        )}
      </div>

      {/* Modal placeholder (onClick triggered) */}
      {selectedSalon && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedSalon(null)}
        >
          <div
            className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center mb-4">
              <div className="text-4xl mb-2">{selectedSalon.logo}</div>
              <h3 className="text-lg font-bold text-gray-900">{selectedSalon.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{selectedSalon.description}</p>
            </div>
            <button
              className="w-full py-3 bg-[#6c63ff] text-white rounded-xl font-bold text-sm hover:bg-[#5a52e0] transition-colors"
              onClick={() => setSelectedSalon(null)}
            >
              Navbat olish — {selectedSalon.nextSlot ?? "Vaqt tanlash"}
            </button>
            <button
              className="w-full py-2 mt-2 text-gray-400 text-sm hover:text-gray-600 transition-colors"
              onClick={() => setSelectedSalon(null)}
            >
              Yopish
            </button>
          </div>
        </div>
      )}
    </section>
  );
}