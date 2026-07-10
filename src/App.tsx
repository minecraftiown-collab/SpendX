import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  ArrowDownToLine, 
  Smartphone, 
  ShieldCheck, 
  Sparkles, 
  Menu, 
  X,
  HelpCircle,
  Plus,
  Minus,
  Heart,
  ExternalLink,
  ChevronRight
} from "lucide-react";
import { Logo } from "./components/Logo";
import { InteractiveMockup } from "./components/InteractiveMockup";
import { Features } from "./components/Features";
import { Pricing } from "./components/Pricing";
// @ts-expect-error - Vite handles jpg asset loading directly
import appPreviewImg from "./assets/images/spendx_app_preview_1783707396365.jpg";

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const apkDownloadUrl = new URL("../SpendX.apk", import.meta.url).href;
  
  // FAQ accordion states
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setFaqOpen(faqOpen === index ? null : index);
  };

  const handleDownloadApk = () => {
    setIsMobileMenuOpen(false);

    const link = document.createElement("a");
    link.href = apkDownloadUrl;
    link.download = "SpendX.apk";
    link.rel = "noopener";
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const faqs = [
    {
      q: "Is it safe to install SpendX via APK direct download?",
      a: "Yes, 100%. SpendX is compiled directly from our secure open source repository and digitally signed. It is fully scanned, free from third-party wrappers, and verified secure by standard Google Play Protect checks. APK distribution allows us to deliver immediate, lightweight updates without store-related delays."
    },
    {
      q: "Does SpendX link to my actual bank accounts?",
      a: "No. SpendX is designed on the principle of complete financial privacy. There is no linking of bank credentials. You log your transactions manually on a sleek ledger, giving you full awareness of where every dollar goes without sharing passwords."
    },
    {
      q: "Where is my financial data stored?",
      a: "Every transaction, category list, and budget allowance you enter is saved strictly on your local device's internal storage. We do not operate secondary servers or cloud analytics. If you clear your app data or uninstall, the data is removed. You can export your data as a standard CSV format anytime."
    },
    {
      q: "Why is SpendX completely free?",
      a: "We believe financial literacy and budgeting are fundamental student rights, not premium paywalled features. SpendX is sponsored and developed as a clean, helpful tool supported by KHERDE GROUP's initiatives to aid student communities globally."
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDF9FF] text-[#1E152A] font-sans antialiased selection:bg-purple-200 selection:text-purple-900 overflow-x-hidden" id="app-root">
      
      {/* Premium Navigation Bar (Top) */}
      <header className="sticky top-0 z-40 bg-[#FDF9FF]/80 backdrop-blur-md border-b border-purple-100/50" id="main-navigation">
        <div className="max-w-7xl mx-auto px-6 h-18 md:h-20 flex items-center justify-between">
          
          {/* Brand Logo Left */}
          <a href="#" className="hover:opacity-90 transition duration-200">
            <Logo variant="full-tagline" size="sm" />
          </a>

          {/* Navigation Links Center (Desktop) */}
          <nav className="hidden md:flex items-center gap-10">
            <a href="#" className="text-[14px] font-bold text-gray-500 hover:text-purple-600 transition duration-200">
              Home
            </a>
            <a href="#about" className="text-[14px] font-bold text-gray-500 hover:text-purple-600 transition duration-200">
              About
            </a>
            <a href="#pricing" className="text-[14px] font-bold text-gray-500 hover:text-purple-600 transition duration-200">
              Pricing
            </a>
          </nav>

          {/* CTA Download Button Right (Desktop) */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={handleDownloadApk}
              className="px-6 py-3 bg-[#1E152A] hover:bg-purple-800 text-white font-bold rounded-full text-xs transition duration-200 shadow-sm hover:shadow-md flex items-center gap-1.5 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <ArrowDownToLine size={13} className="stroke-[3]" />
              Download SpendX
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-[#1E152A] hover:text-purple-600 transition duration-200"
              aria-label="Toggle Mobile Menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-[#FDF9FF] border-b border-purple-100/60 px-6 py-6 space-y-4"
          >
            <div className="flex flex-col gap-4">
              <a
                href="#"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-[14px] font-bold text-gray-600 hover:text-purple-600"
              >
                Home
              </a>
              <a
                href="#about"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-[14px] font-bold text-gray-600 hover:text-purple-600"
              >
                About
              </a>
              <a
                href="#pricing"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-[14px] font-bold text-gray-600 hover:text-purple-600"
              >
                Pricing
              </a>
              
              <button
                onClick={handleDownloadApk}
                className="w-full bg-[#1E152A] hover:bg-purple-800 text-white font-bold py-3 px-4 rounded-xl text-xs transition duration-200 flex items-center justify-center gap-2 shadow-xs"
              >
                <ArrowDownToLine size={13} /> Download APK (Free)
              </button>
            </div>
          </motion.div>
        )}
      </header>

      {/* Main Container */}
      <main>
        
        {/* HERO SECTION (WhatsApp download style setup) */}
        <section className="relative pt-10 pb-20 md:pt-16 md:pb-28 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Background Glow */}
          <div className="absolute top-1/4 left-0 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl -z-10" />

          {/* Left Column (Hero Copy & Core Download Card) */}
          <div className="lg:col-span-7 space-y-8" id="hero-left-column">
            
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-purple-100/60 border border-purple-200/50 text-[11px] font-extrabold text-purple-700 uppercase tracking-widest animate-pulse">
                <Sparkles size={11} /> 100% Student-Friendly FinTech
              </span>
              
              {/* Main Headline */}
              <h1 className="font-sans font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#1E152A] leading-tight md:leading-none">
                Download <span className="text-purple-600 relative inline-block">SpendX</span>
              </h1>
              
              {/* Subheadline */}
              <p className="font-sans text-base md:text-lg text-gray-500 max-w-xl leading-relaxed">
                Take control of your student allowance. Track your daily expenses, manage custom category budgets, and save smarter every month with zero subscriptions.
              </p>
            </div>

            {/* Core Platform Download White Card */}
            <div className="bg-white rounded-3xl border border-purple-100 p-6 md:p-8 shadow-[0_15px_40px_-5px_rgba(109,40,217,0.04)] max-w-lg relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-purple-100/15 rounded-full -mr-8 -mt-8 transition-transform duration-500 group-hover:scale-125" />
              
              <div className="flex items-start gap-4 mb-5">
                <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600 shrink-0">
                  <Smartphone size={24} />
                </div>
                <div>
                  <h3 className="font-sans font-extrabold text-lg md:text-xl text-[#1E152A]">
                    SpendX for Android
                  </h3>
                  <p className="font-sans text-xs text-purple-600 font-semibold mt-0.5">
                    Beta Edition v1.0.0 • Clean Release
                  </p>
                </div>
              </div>

              <p className="font-sans text-sm text-gray-500 leading-relaxed mb-6">
                Get real-time tracking, instant budget alerts, and complete financial privacy. Exclusively available on our official website.
              </p>

              {/* Large Highly Prominent Download APK Button */}
              <button
                onClick={handleDownloadApk}
                className="w-full bg-[#1E152A] hover:bg-purple-900 text-white font-extrabold py-4 px-6 rounded-2xl transition duration-300 transform hover:-translate-y-0.5 active:translate-y-0 text-sm flex items-center justify-center gap-2.5 shadow-md hover:shadow-lg cursor-pointer"
              >
                <ArrowDownToLine size={16} className="stroke-[3]" />
                Download APK File Direct
              </button>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 pt-4 border-t border-purple-50">
                <span className="text-[11px] text-gray-400 font-medium flex items-center gap-1">
                  <ShieldCheck size={14} className="text-green-500" /> Secure Verification Scan
                </span>
                <span className="text-[11px] text-gray-400 font-mono">
                  File Size: 14.7 MB
                </span>
              </div>
            </div>

          </div>

          {/* Right Column (High Fidelity Device Preview) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center" id="hero-right-column">
            <div className="relative mx-auto w-full max-w-[340px] md:max-w-[360px]" id="phone-mockup-wrapper">
              {/* Decorative ambient glowing backdrops matching the lavender theme */}
              <div className="absolute -inset-10 bg-gradient-to-tr from-purple-300 via-fuchsia-200 to-indigo-200 rounded-[50px] blur-3xl opacity-55 -z-10 animate-pulse duration-10000" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-white/40 border border-purple-100/50 rounded-[42px] backdrop-blur-md -z-10" />

              {/* Smartphone Outer Container */}
              <div className="relative bg-[#1E152A] rounded-[44px] p-3.5 shadow-[0_25px_60px_-15px_rgba(88,28,135,0.25)] border-[5px] border-[#2C1E3C]">
                {/* Dynamic Island / Notch */}
                <div className="absolute top-5 left-1/2 -translate-x-1/2 w-28 h-6 bg-[#120B1C] rounded-full z-30 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 bg-[#251A33] rounded-full mr-2" />
                  <div className="w-1.5 h-1.5 bg-[#1F152B] rounded-full" />
                </div>
                {/* Phone Speaker Slot */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-1 bg-white/10 rounded-full z-30" />

                {/* Screen Area */}
                <div className="relative bg-[#0E0E10] rounded-[32px] overflow-hidden flex flex-col h-[580px]">
                  <img
                    src={appPreviewImg}
                    alt="SpendX Dark Mode App Preview"
                    className="w-full h-full object-cover select-none"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>

        </section>

        {/* SPENDX PROMOTION BRAND STRIP (Clean & minimalistic) */}
        <section className="bg-purple-950 text-white py-10 overflow-hidden relative" id="brand-strip">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(109,40,217,0.15),transparent_60%)]" />
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
            <div>
              <p className="font-sans text-purple-200 text-xs font-bold uppercase tracking-widest">A member of the collective ecosystem</p>
              <h4 className="font-sans font-bold text-lg md:text-xl text-white mt-1">Empowering the next generation of students with clean tools</h4>
            </div>
            <div className="flex items-center gap-4 border-l-2 border-purple-800 pl-4 md:pl-6">
              <span className="text-sm font-semibold tracking-wide text-purple-200">
                Created by
              </span>
              <span className="font-sans font-black text-sm uppercase tracking-widest text-white bg-purple-900 px-3.5 py-1.5 rounded-lg border border-purple-800">
                KHERDE GROUP Pvt. Ltd.
              </span>
            </div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <Features />

        {/* PRICING SECTION */}
        <Pricing onDownloadClick={handleDownloadApk} />

        {/* FREQUENTLY ASKED QUESTIONS (FAQ) */}
        <section className="py-20 md:py-28 px-6 max-w-4xl mx-auto" id="faq">
          <div className="text-center mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-purple-600 bg-purple-50 px-3.5 py-1.5 rounded-full inline-block mb-3">
              FAQ Helpdesk
            </span>
            <h2 className="font-sans font-extrabold text-3xl md:text-4xl text-[#1E152A] tracking-tight">
              Have questions? We've got answers.
            </h2>
            <p className="font-sans text-sm text-gray-500 mt-3 leading-relaxed">
              Find instant support regarding APK security, local storage logic, and general SpendX features.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = faqOpen === index;
              return (
                <div 
                  key={index}
                  className="bg-white border border-purple-100 rounded-2xl overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full p-6 text-left flex justify-between items-center gap-4 focus:outline-none"
                  >
                    <span className="font-sans font-extrabold text-sm md:text-base text-[#1E152A] hover:text-purple-600 transition">
                      {faq.q}
                    </span>
                    <span className="text-purple-600 bg-purple-50 p-1 rounded-md">
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-0 border-t border-purple-50">
                      <p className="font-sans text-sm text-gray-500 leading-relaxed pt-4">
                        {faq.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* SECONDARY FINAL DOWNLOAD CALL-TO-ACTION (Spacious / WhatsApp download footer style) */}
        <section className="bg-gradient-to-tr from-purple-100/50 via-[#FAF6FF] to-fuchsia-100/40 py-20 md:py-24 px-6 border-t border-purple-100 text-center relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-purple-200/20 rounded-full blur-3xl -z-10" />
          
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="font-sans font-black text-3xl md:text-4xl lg:text-5xl text-[#1E152A] tracking-tight leading-tight">
              Ready to master your pocket money?
            </h2>
            <p className="font-sans text-sm md:text-base text-gray-500 leading-relaxed max-w-lg mx-auto">
              Download SpendX direct APK today. Zero signups, zero configuration, completely offline and private budgeting at your fingertips.
            </p>
            
            <div className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4">
              <button
                onClick={handleDownloadApk}
                className="w-full sm:w-auto px-8 py-4 bg-[#1E152A] hover:bg-purple-800 text-white font-extrabold rounded-full text-sm transition duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <ArrowDownToLine size={15} />
                Get SpendX for Android (Free)
              </button>
            </div>

            <p className="text-[11px] text-gray-400 font-medium">
              Requires Android 8.0 or newer. Verified clean package.
            </p>
          </div>
        </section>

      </main>

      {/* FOOTER SECTION */}
      <footer className="bg-white border-t border-purple-50/50 py-12 md:py-16 px-6" id="app-footer">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 items-start">
          
          {/* Footer Logo Column */}
          <div className="md:col-span-2 space-y-4">
            <Logo variant="full-tagline" size="sm" />
            <p className="font-sans text-xs text-gray-400 max-w-xs leading-relaxed mt-4">
              SpendX is an independent personal budgeting ledger app for students, crafted with a dedication to security, speed, and privacy.
            </p>
            <p className="text-xs text-gray-400">
              © 2026 SpendX. All rights reserved.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="font-sans font-extrabold text-xs uppercase tracking-wider text-[#1E152A] mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#" className="font-sans text-xs text-gray-500 hover:text-purple-600 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="font-sans text-xs text-gray-500 hover:text-purple-600 transition">
                  About Features
                </a>
              </li>
              <li>
                <a href="#pricing" className="font-sans text-xs text-gray-500 hover:text-purple-600 transition">
                  Pricing Plans
                </a>
              </li>
              <li>
                <a href="#faq" className="font-sans text-xs text-gray-500 hover:text-purple-600 transition">
                  FAQ Helpdesk
                </a>
              </li>
            </ul>
          </div>

          {/* Corporate / Ecosystem Column */}
          <div>
            <h4 className="font-sans font-extrabold text-xs uppercase tracking-wider text-[#1E152A] mb-4">
              Ecosystem
            </h4>
            <ul className="space-y-2.5">
              <li>
                <span className="font-sans text-xs text-gray-400 block font-medium">
                  KHERDE GROUP Pvt. Ltd.
                </span>
                <span className="font-sans text-[11px] text-purple-600 block font-semibold mt-1">
                  Founder of SpendX : "Swareet Kherde"
                </span>
              </li>
              <li className="pt-2">
                <span className="font-sans text-[10px] text-purple-600 font-semibold flex items-center gap-1">
                  Crafted with <Heart size={10} className="fill-purple-600 text-purple-600" /> for Students
                </span>
              </li>
            </ul>
          </div>

        </div>
      </footer>

    </div>
  );
}
