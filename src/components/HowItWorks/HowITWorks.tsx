import { FiSearch, FiCheckCircle } from "react-icons/fi";
import { MdChecklist, MdAccessTime } from "react-icons/md";

const steps = [
  {
    number: "01",
    icon: <FiSearch className="text-2xl" />,
    title: "Salon tanlang",
    description: "Minglab salonlar orasidan o'zingizga yoqqanini tanlang",
    color: "#6c63ff",
    bg: "from-[#6c63ff] to-[#8b85ff]",
  },
  {
    number: "02",
    icon: <MdChecklist className="text-2xl" />,
    title: "Xizmat va usta",
    description: "Kerakli xizmat va mutaxassisni tanlang",
    color: "#00c9b1",
    bg: "from-[#00c9b1] to-[#00e5cc]",
  },
  {
    number: "03",
    icon: <MdAccessTime className="text-2xl" />,
    title: "Vaqt belgilang",
    description: "Qulay bo'sh vaqtni tanlang va band qiling",
    color: "#f59e0b",
    bg: "from-[#f59e0b] to-[#fbbf24]",
  },
  {
    number: "04",
    icon: <FiCheckCircle className="text-2xl" />,
    title: "Tasdiqlang",
    description: "5,000 so'm depozit to'lang va broningiz tayyor!",
    color: "#10b981",
    bg: "from-[#10b981] to-[#34d399]",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-white py-20 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#6c63ff]/10 text-[#6c63ff] text-xs font-bold tracking-widest uppercase mb-4">
            Jarayon
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0d1b2e] mb-3">
            Qanday ishlaydi?
          </h2>
          <p className="text-gray-400 text-sm max-w-sm mx-auto">
            4 oddiy qadamda navbatingizni band qiling
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px">
            <div className="w-full h-full border-t-2 border-dashed border-gray-200" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="group flex flex-col items-center text-center relative">
                {/* Big number background */}
                <div
                  className="absolute -top-4 left-1/2 -translate-x-1/2 text-7xl font-black select-none pointer-events-none transition-opacity duration-300 opacity-[0.06] group-hover:opacity-[0.12]"
                  style={{ color: step.color }}
                >
                  {step.number}
                </div>

                {/* Icon circle */}
                <div className="relative z-10 mb-5">
                  {/* Outer ring */}
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:-translate-y-2 group-hover:shadow-xl"
                    style={{
                      background: `linear-gradient(135deg, ${step.color}22, ${step.color}44)`,
                      border: `1.5px solid ${step.color}33`,
                    }}
                  >
                    {/* Inner filled */}
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.bg} flex items-center justify-center text-white shadow-md`}
                    >
                      {step.icon}
                    </div>
                  </div>

                  {/* Step badge */}
                  <div
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-black shadow"
                    style={{ backgroundColor: step.color }}
                  >
                    {i + 1}
                  </div>
                </div>

                {/* Text */}
                <h3 className="font-extrabold text-[#0d1b2e] text-base mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed max-w-[180px]">
                  {step.description}
                </p>

                {/* Arrow (mobile) */}
                {i < steps.length - 1 && (
                  <div className="sm:hidden mt-6 text-gray-200 text-2xl">↓</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-14 text-center">
          <button className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#6c63ff] to-[#00c9b1] text-white font-bold text-sm shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
            Hoziroq boshlash
            <FiSearch className="text-base" />
          </button>
          <p className="text-gray-400 text-xs mt-3">
            Ro'yxatdan o'tish shart emas · Bepul
          </p>
        </div>
      </div>
    </section>
  );
}