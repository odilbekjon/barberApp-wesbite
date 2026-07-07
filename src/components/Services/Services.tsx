import { useState } from "react";
import { FiChevronRight } from "react-icons/fi";
import type { Service } from "../../constants/services";
import {
  MdStar
} from "react-icons/md";
import { categories } from "../../constants/services";
import type { Category } from "../../constants/services";

function ServiceCard({
  service,
  color,
  onClick,
}: {
  service: Service;
  color: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="group relative w-full text-left bg-white rounded-2xl border border-gray-100 p-4 hover:border-transparent hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
      style={{ "--accent": color } as React.CSSProperties}
    >
      {service.popular && (
        <span
          className="absolute -top-2 -right-2 px-2 py-0.5 rounded-full text-white text-[10px] font-bold shadow"
          style={{ backgroundColor: color }}
        >
          TOP
        </span>
      )}

      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110"
        style={{ backgroundColor: color + "18", color }}
      >
        {service.icon}
      </div>

      {/* Name */}
      <p className="font-bold text-gray-800 text-sm mb-1">{service.name}</p>

      {/* Duration */}
      <p className="text-xs text-gray-400 mb-3">{service.duration}</p>

      {/* Bottom row */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold" style={{ color }}>
          {service.priceFrom.toLocaleString()} so'm dan
        </span>
        <span className="text-[11px] text-gray-400">
          {service.salonCount} ta salon
        </span>
      </div>

      {/* Hover underline */}
      <div
        className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
        style={{ backgroundColor: color }}
      />
    </button>
  );
}

// ─── Category Block ───────────────────────────────────────────────────────────

function CategoryBlock({ category }: { category: Category }) {
  const [, setHovered] = useState<string | null>(null);

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className={`bg-gradient-to-r ${category.bgGradient} px-6 py-5 border-b border-gray-100`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shadow-sm"
              style={{ backgroundColor: category.color + "20" }}
            >
              {category.emoji}
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-[#0d1b2e]">
                {category.label}
              </h3>
              <p className="text-xs text-gray-400">
                {category.services.length} ta xizmat turi
              </p>
            </div>
          </div>

          <button
            className="flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-xl transition-colors"
            style={{ color: category.color, backgroundColor: category.color + "15" }}
          >
            Barchasi
            <FiChevronRight />
          </button>
        </div>
      </div>

      {/* Services grid */}
      <div className="p-5 grid grid-cols-2 sm:grid-cols-3 gap-3">
        {category.services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            color={category.color}
            onClick={() => setHovered(service.id)}
          />
        ))}
      </div>

      {/* Footer stat */}
      <div
        className="mx-5 mb-5 rounded-2xl px-4 py-3 flex items-center justify-between"
        style={{ backgroundColor: category.color + "10" }}
      >
        <div className="flex items-center gap-2">
          <MdStar style={{ color: category.color }} className="text-lg" />
          <span className="text-xs text-gray-500">
            Toshkentda{" "}
            <span className="font-bold text-gray-700">
              {category.id === "sartaroshxona" ? "120+" : "200+"} ta{" "}
              {category.id === "sartaroshxona" ? "sartaroshxona" : "salon"}
            </span>{" "}
            mavjud
          </span>
        </div>
        <button
          className="text-xs font-bold transition-colors"
          style={{ color: category.color }}
        >
          Hammasini ko'rish →
        </button>
      </div>
    </div>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────────

export default function ServiceCategoriesSection() {
  return (
    <section className="bg-[#f8fafc] py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section title */}
        <div className="text-center mb-10">
          <p className="text-sm font-semibold text-[#00c9b1] tracking-widest uppercase mb-2">
            Xizmatlar
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0d1b2e]">
            Xizmat kategoriyalari
          </h2>
          <p className="text-gray-500 text-sm mt-2 max-w-md mx-auto">
            O'zingizga kerakli xizmatni toping — sartaroshxona yoki go'zallik saloni
          </p>
        </div>

        {/* Two columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {categories.map((cat) => (
            <CategoryBlock key={cat.id} category={cat} />
          ))}
        </div>
      </div>
    </section>
  );
}