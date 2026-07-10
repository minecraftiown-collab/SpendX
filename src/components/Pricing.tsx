import React from "react";
import { Check, ShieldCheck, Sparkles, HelpCircle } from "lucide-react";

interface PricingProps {
  onDownloadClick: () => void;
}

export const Pricing: React.FC<PricingProps> = ({ onDownloadClick }) => {
  const checklist = [
    "Dynamic Visual Analytics",
    "Smart Budget Limits",
    "On-device premium database storage",
    "Detailed Timeline Logs",
    "Premium Dark Mode",
    "Zero advertisement banners or trackers",
  ];

  return (
    <section id="pricing" className="py-20 md:py-28 px-6 bg-gradient-to-b from-[#FAF6FF] to-white relative overflow-hidden">
      {/* Decorative vector background meshes */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-purple-200/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-fuchsia-200/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto text-center mb-14 md:mb-16">
        <span className="text-xs font-extrabold uppercase tracking-widest text-purple-600 bg-purple-50 px-3.5 py-1.5 rounded-full inline-block mb-4">
          Transparent Pricing
        </span>
        <h2 className="font-sans font-extrabold text-3xl md:text-4xl text-[#1E152A] tracking-tight">
          Simple, honest, and forever free
        </h2>
        <p className="font-sans text-base text-gray-500 mt-3 leading-relaxed max-w-2xl mx-auto">
          No credit card required. No monthly subscriptions. Just a premium finance utility engineered directly for student lifestyles.
        </p>
      </div>

      <div className="max-w-xl mx-auto" id="pricing-card-wrapper">
        <div className="bg-white rounded-3xl border-2 border-purple-200/80 p-8 md:p-12 shadow-[0_20px_50px_rgba(109,40,217,0.06)] relative hover:shadow-[0_20px_60px_rgba(109,40,217,0.1)] transition-all duration-300 group">
          
          {/* Popular/Official Badge */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-purple-600 text-white font-extrabold text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full shadow-md flex items-center gap-1">
            <Sparkles size={11} /> Lifetime Student Plan
          </div>

          <div className="text-center pb-6 border-b border-purple-50">
            <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">SpendX Premium Edition</p>
            <div className="flex items-center justify-center gap-1.5">
              <span className="text-4xl md:text-5xl font-black text-[#1E152A]">$0</span>
              <span className="text-sm text-gray-400 font-semibold uppercase">/ forever</span>
            </div>
            <p className="text-xs text-purple-600 font-semibold mt-2.5 bg-purple-50 py-1.5 px-4 rounded-lg inline-block">
              100% free with complete privacy
            </p>
          </div>

          {/* List of features */}
          <div className="py-8">
            <h4 className="text-xs font-extrabold text-[#1E152A] uppercase tracking-wider mb-5 text-left">
              What's included:
            </h4>
            <ul className="space-y-4">
              {checklist.map((feat, index) => (
                <li key={index} className="flex items-start gap-3 text-left">
                  <div className="w-5 h-5 rounded-full bg-purple-50 flex items-center justify-center text-purple-600 shrink-0 mt-0.5 group-hover:bg-purple-600 group-hover:text-white transition duration-300">
                    <Check size={12} className="stroke-[3]" />
                  </div>
                  <span className="font-sans text-sm text-gray-600 font-medium">
                    {feat}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pricing CTA */}
          <div className="space-y-4">
            <button
              onClick={onDownloadClick}
              className="w-full bg-[#1E152A] hover:bg-purple-900 text-white font-bold py-4 rounded-2xl shadow-md transition duration-300 transform hover:-translate-y-0.5 active:translate-y-0 text-sm flex items-center justify-center gap-2"
            >
              Download SpendX APK Now
            </button>
            <div className="flex items-center justify-center gap-1 text-[11px] text-gray-400 font-medium">
              <ShieldCheck size={14} className="text-green-500" />
              Verified Clean • Virus-free official release
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
