import { Scissors } from "lucide-react";
import { useNavigate } from "react-router-dom";

const navLinks = [
  "Bosh sahifa",
  "Salonlar",
  "Qanday ishlaydi?",
  "Aloqa",
];

export default function Header() {

  const navigate = useNavigate();

  return (
    <header className="w-full border-b bg-white">
      <div className="mx-auto max-w-7xl h-22 px-8 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-violet-100">
            <Scissors className="w-6 h-6 text-violet-600" />
          </div>

          <h1 className="text-2xl font-bold text-violet-600">
            BookSalon
          </h1>
        </div>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-14">
          {navLinks.map((item) => (
            <a
              key={item}
              href="#"
              className="
                text-slate-600
                font-medium
                hover:text-violet-600
                transition
              "
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/login')}
            className="rounded-full px-8 h-11 text-base"
          >
            Kirish
          </button>

          <button onClick={() => navigate('/register')} className="rounded-full px-8 h-11 text-base bg-violet-600 hover:bg-violet-700">
            Ro'yxatdan o'tish
          </button>
        </div>
      </div>
    </header>
  );
}