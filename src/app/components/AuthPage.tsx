import React, { useState } from "react";
import { Mail, Lock, User, ArrowRight, Leaf, ShieldCheck } from "lucide-react";
import { MiniCat } from "./MiniCat";

interface AuthPageProps {
  onLogin: (username: string) => void;
}

export function AuthPage({ onLogin }: AuthPageProps) {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      onLogin(username || "新夥伴");
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-6 bg-[#eaf6e2]">
      <div className="w-full max-w-[340px] flex flex-col items-center gap-8">

        {/* Logo Section */}
        <div className="flex flex-col items-center gap-2 animate-bounce-slow">
          <div className="w-24 h-24 rounded-[40px] bg-white shadow-xl shadow-green-200/50 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-transparent" />
            <MiniCat type="leopard_cat" size={64} expression="happy" />
          </div>
          <div className="text-center">
            <h1 className="text-3xl font-black text-[#2d4a22] tracking-tight">久坐星球</h1>
            <p className="text-sm text-[#7a9e6a] font-medium">讓特有種動物陪你建立健康習慣</p>
          </div>
        </div>

        {/* Form Section */}
        <div className="w-full bg-white/80 backdrop-blur-md rounded-[32px] p-8 shadow-sm border border-white/50">
          <h2 className="text-xl font-bold text-[#2d4a22] mb-6">
            {isRegister ? "加入我們" : "歡迎回來"}
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {isRegister && (
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#aac0a0]">
                  <User size={18} />
                </div>
                <input
                  type="text"
                  placeholder="使用者名稱"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-[#f0f7ed] border-none rounded-2xl py-3.5 pl-11 pr-4 text-sm focus:ring-2 focus:ring-[#5aaa3c]/20 outline-none transition-all"
                  required
                />
              </div>
            )}

            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#aac0a0]">
                <Mail size={18} />
              </div>
              <input
                type="email"
                placeholder="電子郵件"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#f0f7ed] border-none rounded-2xl py-3.5 pl-11 pr-4 text-sm focus:ring-2 focus:ring-[#5aaa3c]/20 outline-none transition-all"
                required
              />
            </div>

            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#aac0a0]">
                <Lock size={18} />
              </div>
              <input
                type="password"
                placeholder="密碼"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#f0f7ed] border-none rounded-2xl py-3.5 pl-11 pr-4 text-sm focus:ring-2 focus:ring-[#5aaa3c]/20 outline-none transition-all"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#5aaa3c] hover:bg-[#4a9e2e] text-white font-bold py-4 rounded-2xl mt-2 flex items-center justify-center gap-2 shadow-lg shadow-green-200 transition-all active:scale-95 disabled:opacity-70"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {isRegister ? "註冊帳號" : "登入星球"}
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 flex flex-col gap-4 items-center">
            <button
              onClick={() => setIsRegister(!isRegister)}
              className="text-sm font-bold text-[#7a9e6a] hover:text-[#5aaa3c] transition-colors"
            >
              {isRegister ? "已經有帳號了？ 立即登入" : "還沒加入？ 點我註冊"}
            </button>

            <div className="w-full flex items-center gap-2 opacity-30">
              <div className="flex-1 h-px bg-[#2d4a22]" />
              <span className="text-[10px] font-bold text-[#2d4a22]">OR</span>
              <div className="flex-1 h-px bg-[#2d4a22]" />
            </div>

            <div className="flex gap-4">
              <button className="w-12 h-12 rounded-2xl bg-[#f0f7ed] flex items-center justify-center hover:bg-[#e8f5e2] transition-colors">
                <span className="text-lg">G</span>
              </button>
              <button className="w-12 h-12 rounded-2xl bg-[#f0f7ed] flex items-center justify-center hover:bg-[#e8f5e2] transition-colors">
                <span className="text-lg">f</span>
              </button>
              <button className="w-12 h-12 rounded-2xl bg-[#f0f7ed] flex items-center justify-center hover:bg-[#e8f5e2] transition-colors">
                <span className="text-lg"></span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="flex items-center gap-2 text-[#aac0a0]">
          <ShieldCheck size={14} />
          <p className="text-[10px] font-medium">您的健康數據將受到嚴格加密保護</p>
        </div>
      </div>

      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
