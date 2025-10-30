import React, { useState } from "react";
import { useAuth } from "./useAuthContext.jsx";
import { useNavigate, Link } from "react-router-dom";
import Iridescence from "./Iridescence";

const Login = () => {
  const { loginWithEmail, registerWithEmail, loginWithGoogle } = useAuth();
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!emailOrPhone.trim() || !password.trim()) {
      alert("Iltimos, barcha maydonlarni to'ldiring!");
      return;
    }

    setIsLoading(true);
    let success;
    if (isRegister) {
      success = await registerWithEmail(
        emailOrPhone,
        password,
        emailOrPhone.includes("@") ? "" : emailOrPhone
      );
    } else {
      success = await loginWithEmail(emailOrPhone, password);
    }

    setIsLoading(false);
    if (success) {
      setTimeout(() => navigate("/"), 500);
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen overflow-hidden bg-black text-white">
      {/* Iridescence background */}
      <div className="absolute inset-0 z-0">
        <Iridescence
          color={[0.5, 0.5, 0.7]}
          mouseReact={false}
          amplitude={0.1}
          speed={1.0}
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Login/Register Box - YANGILANGAN */}
      <div className="relative z-10 w-full max-w-md mx-4">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-cyan-500/20 blur-3xl animate-pulse"></div>

        {/* Main card */}
        <div className="relative bg-gradient-to-br from-white/15 via-white/5 to-white/15 backdrop-blur-3xl border border-white/30 rounded-[2rem] shadow-[0_8px_32px_0_rgba(0,200,255,0.25),0_0_80px_0_rgba(0,200,255,0.1)] p-10 transition-all duration-500 hover:shadow-[0_8px_48px_0_rgba(0,200,255,0.35),0_0_100px_0_rgba(0,200,255,0.15)] hover:scale-[1.01]">
          {/* Decorative corner accents */}
          <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-cyan-400/50 rounded-tl-[2rem]"></div>
          <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-cyan-400/50 rounded-br-[2rem]"></div>

          {/* Header */}
          <div className="text-center mb-10 relative">
            <div className="inline-block mb-4">
              <div className="w-10 h-10 mx-auto bg-gradient-to-br from-cyan-400/20 to-blue-400/20 rounded-full flex items-center justify-center border border-cyan-400/30 shadow-lg shadow-cyan-400/20">
                <svg
                  className="w-7 h-7 text-cyan-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
            </div>

            <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-300 to-cyan-300 mb-3 tracking-tight leading-tight">
              {isRegister ? "Ro'yxatdan o'tish" : "Xush kelibsiz"}
            </h2>
            <p className="text-gray-300/80 text-sm font-light tracking-wide">
              {isRegister
                ? "Yangi hisob yarating va boshlang"
                : "Davom etish uchun hisobingizga kiring"}
            </p>
          </div>

          {/* Back link */}
          <div className="mb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400/30 text-cyan-300 hover:text-cyan-200 transition-all duration-300 text-sm group"
            >
              <svg
                className="w-4 h-4 transition-transform group-hover:-translate-x-1 duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Bosh sahifaga qaytish
            </Link>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col space-y-6">
            {/* Email or Phone - YANGILANGAN */}
            <div className="relative group">
              <label className="block text-xs font-medium text-gray-300 mb-2 ml-1">
                Email yoki Telefon
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg
                    className="w-5 h-5 text-gray-400 group-focus-within:text-cyan-400 transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="example@mail.com"
                  value={emailOrPhone}
                  onChange={(e) => setEmailOrPhone(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white/10 text-white placeholder-gray-500 outline-none border border-white/20 focus:border-cyan-400/60 focus:bg-white/15 transition-all duration-300 font-light"
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400/0 via-blue-400/0 to-cyan-400/0 opacity-0 group-focus-within:opacity-100 group-focus-within:from-cyan-400/10 group-focus-within:via-blue-400/10 group-focus-within:to-cyan-400/10 -z-10 blur-xl transition-all duration-500"></div>
              </div>
            </div>

            {/* Password - YANGILANGAN */}
            <div className="relative group">
              <label className="block text-xs font-medium text-gray-300 mb-2 ml-1">
                Parol
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg
                    className="w-5 h-5 text-gray-400 group-focus-within:text-cyan-400 transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white/10 text-white placeholder-gray-500 outline-none border border-white/20 focus:border-cyan-400/60 focus:bg-white/15 transition-all duration-300 font-light"
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400/0 via-blue-400/0 to-cyan-400/0 opacity-0 group-focus-within:opacity-100 group-focus-within:from-cyan-400/10 group-focus-within:via-blue-400/10 group-focus-within:to-cyan-400/10 -z-10 blur-xl transition-all duration-500"></div>
              </div>
            </div>

            {/* Submit button - YANGILANGAN */}
            <button
              type="submit"
              disabled={isLoading}
              className="relative overflow-hidden group mt-2"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-blue-600 to-cyan-600 rounded-2xl opacity-100 group-hover:opacity-0 transition-opacity duration-300"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400/0 via-white/30 to-cyan-400/0 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>

              <div className="relative px-6 py-4 text-white font-semibold text-base tracking-wide flex items-center justify-center gap-2">
                {isLoading ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    <span>Yuklanmoqda...</span>
                  </>
                ) : (
                  <>
                    <span>{isRegister ? "Ro'yxatdan o'tish" : "Kirish"}</span>
                    <svg
                      className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </>
                )}
              </div>

              <div className="absolute inset-0 rounded-2xl shadow-lg shadow-cyan-500/0 group-hover:shadow-cyan-500/50 transition-all duration-300"></div>
            </button>
          </form>

          {/* Divider - YANGILANGAN */}
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
            <span className="text-gray-400 text-xs font-medium tracking-wider uppercase">
              yoki
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
          </div>

          {/* Google login - YANGILANGAN */}
          <button onClick={loginWithGoogle} className="w-full group relative">
            <div className="absolute inset-0 bg-white/95 rounded-2xl opacity-100 group-hover:opacity-0 transition-opacity duration-300"></div>
            <div className="absolute inset-0 bg-white rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg shadow-white/20"></div>

            <div className="relative px-6 py-4 text-gray-800 font-semibold text-base flex items-center justify-center gap-3">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span className="group-hover:text-gray-900 transition-colors">
                Google orqali kirish
              </span>
            </div>
          </button>

          {/* Toggle login/register - YANGILANGAN */}
          <div className="text-center mt-8 pt-6 border-t border-white/10">
            {isRegister ? (
              <div className="flex items-center justify-center gap-2 text-sm">
                <span className="text-gray-400">Hisobingiz bormi?</span>
                <button
                  onClick={() => setIsRegister(false)}
                  className="text-cyan-400 hover:text-cyan-300 font-semibold hover:underline decoration-2 underline-offset-4 transition-all"
                >
                  Kirish
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2 text-sm">
                <span className="text-gray-400">Hisobingiz yo'qmi?</span>
                <button
                  onClick={() => setIsRegister(true)}
                  className="text-cyan-400 hover:text-cyan-300 font-semibold hover:underline decoration-2 underline-offset-4 transition-all"
                >
                  Ro'yxatdan o'tish
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
