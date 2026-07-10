import React from "react";
import { 
  Zap, 
  PieChart, 
  Lock, 
  Sparkles, 
  Percent, 
  Award,
  Bell,
  PiggyBank
} from "lucide-react";

interface FeatureCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, description }) => {
  return (
    <div className="bg-white/80 backdrop-blur-xs p-6 md:p-8 rounded-2xl border border-purple-100/50 hover:border-purple-200 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group" id={`feature-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 mb-5 group-hover:bg-purple-600 group-hover:text-white transition-all duration-300">
        <Icon size={24} />
      </div>
      <h3 className="font-sans font-bold text-lg md:text-xl text-[#1E152A] mb-2.5">
        {title}
      </h3>
      <p className="font-sans text-sm text-gray-500 leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export const Features: React.FC = () => {
  const list = [
    {
      icon: PieChart,
      title: "Smart Student Categorization",
      description: "Auto-categorize transactions into student essentials: Food & Drink, Education, Transport, and more.",
    },
    {
      icon: Bell,
      title: "Friendly Budget Alerts",
      description: "Get gentle, custom notifications before your budget runs dry, preventing that classic end-of-month instant ramen diet.",
    },
    {
      icon: Lock,
      title: "Complete Data Privacy",
      description: "Your financial data is yours alone. SpendX saves your statements fully on-device. No tracking, no ads, no cloud sell-outs.",
    },
    {
      icon: PiggyBank,
      title: "Saving Goal Planner",
      description: "Stash away a small fraction of your allowance for a concert ticket, computer upgrade, or summer getaway.",
    },
    {
      icon: Award,
      title: "100% Free for Students",
      description: "Made for students, by students. Enjoy full, unrestricted access to all dashboard tools with absolutely zero hidden fees.",
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 px-6 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
        <span className="text-xs font-extrabold uppercase tracking-widest text-purple-600 bg-purple-50 px-3.5 py-1.5 rounded-full inline-block mb-4">
          Why SpendX?
        </span>
        <h2 className="font-sans font-extrabold text-3xl md:text-4xl text-[#1E152A] tracking-tight leading-tight">
          Keep your pocket money in perfect check
        </h2>
        <p className="font-sans text-base text-gray-500 mt-4 leading-relaxed">
          Everything you need to master your personal finance, build great budgeting habits, and hit your savings milestones without the stress.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {list.map((item, idx) => (
          <FeatureCard
            key={idx}
            icon={item.icon}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </section>
  );
};
