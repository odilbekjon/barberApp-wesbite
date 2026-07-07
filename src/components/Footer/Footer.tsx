import { FaTelegram, FaInstagram, FaFacebook, FaYoutube } from "react-icons/fa";
import { RiScissorsFill } from "react-icons/ri";

export default function Footer() {
    
  const companyLinks = [
    { label: "Biz haqimizda", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Hamkorlik", href: "#" },
    { label: "Aloqa", href: "#" },
  ];

  const supportLinks = [
    { label: "FAQ", href: "#" },
    { label: "Qo'llab-quvvatlash", href: "#" },
    { label: "Maxfiylik siyosati", href: "#" },
    { label: "Foydalanish shartlari", href: "#" },
  ];

  const socialLinks = [
    { label: "Telegram", href: "#", icon: <FaTelegram size={18} /> },
    { label: "Instagram", href: "#", icon: <FaInstagram size={18} /> },
    { label: "Facebook", href: "#", icon: <FaFacebook size={18} /> },
    { label: "YouTube", href: "#", icon: <FaYoutube size={18} /> },
  ];

  return (
    <footer className="bg-[#0f1729] text-white px-8 py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 font-bold text-xl">
            <RiScissorsFill className="text-white" size={22} />
            <span>BookSalon</span>
          </div>
          <p className="text-[#8b93a7] text-sm leading-relaxed max-w-[220px]">
            Sartaroshxona va go'zallik salonlari uchun online navbat platformasi.
            Qulay, tez va ishonchli.
          </p>
        </div>

        {/* Kompaniya */}
        <div>
          <h4 className="font-semibold text-white mb-4">Kompaniya</h4>
          <ul className="flex flex-col gap-3">
            {companyLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-[#8b93a7] text-sm hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Yordam */}
        <div>
          <h4 className="font-semibold text-white mb-4">Yordam</h4>
          <ul className="flex flex-col gap-3">
            {supportLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-[#8b93a7] text-sm hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Ijtimoiy tarmoqlar */}
        <div>
          <h4 className="font-semibold text-white mb-4">Ijtimoiy tarmoqlar</h4>
          <ul className="flex flex-col gap-3">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="flex items-center gap-2 text-[#8b93a7] text-sm hover:text-white transition-colors duration-200"
                >
                  {link.icon}
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};