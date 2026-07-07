import { useState, useRef, useEffect } from "react";
import {
  HiPhone,
  HiArrowRight,
  HiArrowLeft,
  HiUser,
  HiCheckCircle,
  HiDevicePhoneMobile,
} from "react-icons/hi2";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";

type Mode = "login" | "register";
type Step = "form" | "otp" | "success";

// ─── OTP boxes ───────────────────────────────────────────────────────────────
function OtpBoxes({
  value,
  onChange,
  hasError,
}: {
  value: string;
  onChange: (v: string) => void;
  hasError: boolean;
}) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const digits = value.padEnd(6, "").split("").slice(0, 6);

  const update = (arr: string[]) => onChange(arr.join(""));

  const handleInput = (i: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const ch = e.target.value.replace(/\D/g, "").slice(-1);
    const arr = [...digits];
    arr[i] = ch;
    update(arr);
    if (ch && i < 5) refs.current[i + 1]?.focus();
  };

  const handleKey = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      const arr = [...digits];
      if (arr[i]) { arr[i] = ""; update(arr); }
      else if (i > 0) { refs.current[i - 1]?.focus(); }
    }
    if (e.key === "ArrowLeft" && i > 0) refs.current[i - 1]?.focus();
    if (e.key === "ArrowRight" && i < 5) refs.current[i + 1]?.focus();
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    const arr = Array(6).fill("");
    pasted.split("").forEach((c, i) => (arr[i] = c));
    update(arr);
    const next = arr.findIndex((d) => !d);
    refs.current[next === -1 ? 5 : next]?.focus();
  };

  return (
    <div className="flex gap-2.5 justify-center" onPaste={handlePaste}>
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={d}
          onChange={(e) => handleInput(i, e)}
          onKeyDown={(e) => handleKey(i, e)}
          className={`
            w-11 h-13 text-center text-xl font-bold rounded-xl border-2 outline-none
            transition-all duration-200 bg-blue-50 text-blue-900 font-mono
            focus:bg-white focus:ring-2 focus:ring-blue-300 focus:ring-offset-0
            ${hasError
              ? "border-red-400 bg-red-50"
              : d
              ? "border-blue-500 bg-white shadow-sm"
              : "border-blue-200"}
          `}
          style={{ width: 44, height: 52 }}
        />
      ))}
    </div>
  );
}

// ─── Main Auth Component ──────────────────────────────────────────────────────
export default function AuthPage() {
  const [mode, setMode] = useState<Mode>("login");
  const [step, setStep] = useState<Step>("form");

  // form fields
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [rawPhone, setRawPhone] = useState("");
  const [otp, setOtp] = useState("");

  // errors
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  // countdown
  const [countdown, setCountdown] = useState(0);
  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  // phone display format  "90 123 45 67"
  const formatDisplay = (raw: string) => {
    const d = raw.replace(/\D/g, "").slice(0, 9);
    if (d.length <= 2) return d;
    if (d.length <= 5) return `${d.slice(0, 2)} ${d.slice(2)}`;
    if (d.length <= 7) return `${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5)}`;
    return `${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5, 7)} ${d.slice(7)}`;
  };

  const handlePhoneInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, "").slice(0, 9);
    setRawPhone(raw);
  };

  const switchMode = (m: Mode) => {
    setMode(m);
    setStep("form");
    setErrors({});
    setOtp("");
    setFirstName("");
    setLastName("");
    setRawPhone("");
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (mode === "register") {
      if (!firstName.trim()) e.firstName = "Ismni kiriting";
      if (!lastName.trim()) e.lastName = "Familyani kiriting";
    }
    if (rawPhone.length < 9) e.phone = "To'liq telefon raqam kiriting";
    return e;
  };

  const handleSend = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setStep("otp");
    setCountdown(60);
  };

  const handleVerify = async () => {
    if (otp.replace(/\s/g, "").length < 6) {
      setErrors({ otp: "6 raqamli kodni to'liq kiriting" });
      return;
    }
    setErrors({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setStep("success");
  };

  const handleResend = async () => {
    if (countdown > 0) return;
    setOtp("");
    setErrors({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    setCountdown(60);
  };

  // ── UI helpers ──────────────────────────────────────────────────────────────
  const inputBase = `
    w-full px-4 py-3 rounded-xl border-2 outline-none text-sm text-blue-900
    bg-blue-50 placeholder:text-blue-300 transition-all duration-200
    focus:bg-white focus:ring-2 focus:ring-blue-200
  `;
  const inputOk = "border-blue-200 focus:border-blue-400";
  const inputErr = "border-red-400 bg-red-50 focus:ring-red-100 focus:border-red-400";

  const btnPrimary = `
    w-full py-3.5 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2
    bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800
    shadow-lg shadow-blue-200 active:scale-[0.98] transition-all duration-200
    disabled:opacity-60 disabled:cursor-not-allowed
  `;

  // ── Panels ──────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center px-4 py-10">
      {/* Decorative blobs */}
      <div className="fixed -top-20 -left-20 w-80 h-80 bg-blue-200 opacity-30 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed -bottom-15 -right-15 w-72 h-72 bg-blue-300 opacity-20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-md">
        {/* Brand */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-linear-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-300">
              <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" />
              </svg>
            </div>
            <span className="text-xl font-bold text-blue-800" style={{ fontFamily: "Sora, sans-serif" }}>
              BeautySalon
            </span>
          </div>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-[0_8px_40px_rgba(30,58,138,0.12),0_0_0_1px_rgba(37,99,235,0.07)] p-8">

          {/* ── SUCCESS ── */}
          {step === "success" && (
            <div className="flex flex-col items-center text-center gap-5 py-4 animate-[fadeUp_0.4s_ease]">
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center">
                <HiCheckCircle className="text-emerald-500 w-11 h-11" />
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-900" style={{ fontFamily: "Sora, sans-serif" }}>
                  {mode === "register" ? "Ro'yxatdan o'tdingiz!" : "Xush kelibsiz!"}
                </p>
                <p className="text-sm text-blue-400 mt-1">Muvaffaqiyatli tizimga kirdingiz</p>
              </div>
              {mode === "register" && (
                <div className="bg-blue-50 rounded-2xl px-6 py-4 w-full text-left border border-blue-100">
                  <p className="text-xs text-blue-400 font-medium mb-0.5">Ism Familya</p>
                  <p className="text-blue-800 font-bold">{firstName} {lastName}</p>
                  <p className="text-xs text-blue-400 font-medium mt-2 mb-0.5">Telefon</p>
                  <p className="text-blue-800 font-bold font-mono">+998 {formatDisplay(rawPhone)}</p>
                </div>
              )}
              <button
                onClick={() => { setStep("form"); setOtp(""); }}
                className={btnPrimary}
              >
                Bosh sahifaga o'tish <HiArrowRight />
              </button>
            </div>
          )}

          {/* ── FORM & OTP ── */}
          {step !== "success" && (
            <>
              {/* Tab switcher */}
              <div className="flex bg-blue-50 rounded-2xl p-1 mb-8 gap-1">
                {(["login", "register"] as Mode[]).map((m) => (
                  <button
                    key={m}
                    onClick={() => switchMode(m)}
                    className={`
                      flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200
                      ${mode === m
                        ? "bg-white text-blue-600 shadow-md shadow-blue-100"
                        : "text-blue-400 hover:text-blue-600"}
                    `}
                  >
                    {m === "login" ? "Kirish" : "Ro'yxatdan o'tish"}
                  </button>
                ))}
              </div>

              {/* Step indicator dots */}
              <div className="flex items-center gap-2 mb-6">
                {["Ma'lumot", "SMS kod"].map((label, i) => {
                  const current = step === "form" ? 0 : 1;
                  const done = i < current;
                  const active = i === current;
                  return (
                    <div key={i} className="flex items-center gap-2 flex-1 last:flex-none">
                      <div className={`
                        w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border-2 shrink-0 transition-all duration-300
                        ${done ? "bg-emerald-500 border-emerald-500 text-white"
                          : active ? "bg-blue-500 border-blue-500 text-white ring-2 ring-blue-200"
                          : "border-blue-200 text-blue-300"}
                      `}>
                        {done ? "✓" : i + 1}
                      </div>
                      <span className={`text-xs font-medium hidden sm:block transition-colors duration-300
                        ${done ? "text-emerald-600" : active ? "text-blue-600" : "text-blue-300"}`}>
                        {label}
                      </span>
                      {i === 0 && (
                        <div className="flex-1 h-0.5 bg-blue-100 rounded-full overflow-hidden mx-1">
                          <div className={`h-full bg-blue-400 rounded-full transition-all duration-500 ${done ? "w-full" : "w-0"}`} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* ─ FORM step ─ */}
              {step === "form" && (
                <div className="flex flex-col gap-4 animate-[fadeUp_0.35s_ease]">
                  <div>
                    <p className="text-xl font-bold text-blue-900" style={{ fontFamily: "Sora, sans-serif" }}>
                      {mode === "login" ? "Tizimga kirish" : "Ro'yxatdan o'tish"}
                    </p>
                    <p className="text-sm text-blue-400 mt-1">
                      {mode === "login"
                        ? "Telefon raqamingizni kiriting"
                        : "Ma'lumotlaringizni kiriting"}
                    </p>
                  </div>

                  {mode === "register" && (
                    <div className="flex gap-3">
                      <div className="flex-1">
                        <label className="block text-xs font-semibold text-blue-800 mb-1.5">Ism</label>
                        <div className="relative">
                          <HiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-300 w-4 h-4" />
                          <input
                            type="text"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            placeholder="Ali"
                            className={`${inputBase} pl-9 ${errors.firstName ? inputErr : inputOk}`}
                          />
                        </div>
                        {errors.firstName && <p className="text-xs text-red-500 mt-1">{errors.firstName}</p>}
                      </div>
                      <div className="flex-1">
                        <label className="block text-xs font-semibold text-blue-800 mb-1.5">Familya</label>
                        <div className="relative">
                          <HiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-300 w-4 h-4" />
                          <input
                            type="text"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            placeholder="Karimov"
                            className={`${inputBase} pl-9 ${errors.lastName ? inputErr : inputOk}`}
                          />
                        </div>
                        {errors.lastName && <p className="text-xs text-red-500 mt-1">{errors.lastName}</p>}
                      </div>
                    </div>
                  )}

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-semibold text-blue-800 mb-1.5">Telefon raqam</label>
                    <div className="flex gap-2">
                      <div className="flex items-center gap-2 px-3 py-3 bg-blue-50 border-2 border-blue-200 rounded-xl shrink-0">
                        <span className="text-base">🇺🇿</span>
                        <span className="text-sm font-bold text-blue-700" style={{ fontFamily: "Sora, sans-serif" }}>+998</span>
                      </div>
                      <div className="relative flex-1">
                        <HiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-300 w-4 h-4" />
                        <input
                          type="tel"
                          inputMode="numeric"
                          value={formatDisplay(rawPhone)}
                          onChange={handlePhoneInput}
                          placeholder="90 123 45 67"
                          className={`${inputBase} pl-9 tracking-wider ${errors.phone ? inputErr : inputOk}`}
                        />
                      </div>
                    </div>
                    {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                  </div>

                  {/* Submit */}
                  <button onClick={handleSend} disabled={loading} className={btnPrimary}>
                    {loading
                      ? <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      : <><span>SMS kod yuborish</span><HiArrowRight /></>
                    }
                  </button>

                  {/* Divider */}
                  <div className="flex items-center gap-3 my-1">
                    <div className="flex-1 h-px bg-blue-100" />
                    <span className="text-xs text-blue-300 font-medium">yoki</span>
                    <div className="flex-1 h-px bg-blue-100" />
                  </div>

                  {/* Social */}
                  <div className="flex gap-3">
                    <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-blue-100 bg-white hover:bg-blue-50 hover:border-blue-200 transition-all duration-200 text-sm font-semibold text-blue-700">
                      <FcGoogle className="w-5 h-5" /> Google
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-blue-100 bg-white hover:bg-blue-50 hover:border-blue-200 transition-all duration-200 text-sm font-semibold text-blue-700">
                      <FaApple className="w-5 h-5" /> Apple
                    </button>
                  </div>
                </div>
              )}

              {/* ─ OTP step ─ */}
              {step === "otp" && (
                <div className="flex flex-col gap-5 animate-[fadeUp_0.35s_ease]">
                  <button
                    onClick={() => { setStep("form"); setOtp(""); setErrors({}); }}
                    className="flex items-center gap-1.5 text-sm text-blue-400 hover:text-blue-600 transition-colors w-fit"
                  >
                    <HiArrowLeft className="w-4 h-4" /> Orqaga
                  </button>

                  <div>
                    <p className="text-xl font-bold text-blue-900" style={{ fontFamily: "Sora, sans-serif" }}>
                      Kodni tasdiqlang
                    </p>
                    <p className="text-sm text-blue-400 mt-1">
                      <span className="font-semibold text-blue-600">+998 {formatDisplay(rawPhone)}</span>
                      {" "}raqamiga 6 raqamli kod yuborildi
                    </p>
                  </div>

                  <div className="flex flex-col gap-2">
                    <OtpBoxes value={otp} onChange={setOtp} hasError={!!errors.otp} />
                    {errors.otp && (
                      <p className="text-center text-xs text-red-500 font-medium">{errors.otp}</p>
                    )}
                  </div>

                  {/* Resend */}
                  <div className="text-center text-sm text-blue-400">
                    {countdown > 0 ? (
                      <span>
                        Qayta yuborish:{" "}
                        <span className="font-bold text-blue-600" style={{ fontFamily: "Sora, sans-serif" }}>
                          {String(countdown).padStart(2, "0")}s
                        </span>
                      </span>
                    ) : (
                      <button
                        onClick={handleResend}
                        className="text-blue-500 font-semibold hover:text-blue-700 underline underline-offset-2 transition-colors"
                      >
                        Kodni qayta yuborish
                      </button>
                    )}
                  </div>

                  {/* Hint */}
                  <div className="flex items-center gap-2.5 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">
                    <HiDevicePhoneMobile className="text-blue-400 w-5 h-5 shrink-0" />
                    <p className="text-xs text-blue-500">Demo: istalgan 6 ta raqam ishlaydi</p>
                  </div>

                  <button
                    onClick={handleVerify}
                    disabled={loading || otp.length < 6}
                    className={btnPrimary}
                  >
                    {loading
                      ? <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      : <><span>Tasdiqlash</span><HiArrowRight /></>
                    }
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-blue-400 mt-6">
          © 2025 BeautySalon. Barcha huquqlar himoyalangan.
        </p>
      </div>
    </div>
  );
}