import { Shield } from "lucide-react";

export const Header = () => {
  return (
    <header className="text-center py-8 px-5 bg-gradient-primary rounded-2xl shadow-card mb-8 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-50"></div>
      <div className="relative z-10">
        <div className="flex items-center justify-center gap-4 mb-3">
          <Shield className="w-10 h-10 animate-pulse-glow" />
          <h1 className="text-4xl font-bold font-montserrat">MediShield Personal Assistant</h1>
        </div>
        <p className="text-lg opacity-90">Your AI-Powered Health Plan Advisor</p>
      </div>
    </header>
  );
};