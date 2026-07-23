import React from "react";
import { UserCheck, Wallet, TrendingUp, MapPin } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  UserCheck: UserCheck,
  Wallet: Wallet,
  TrendingUp: TrendingUp,
  MapPin: MapPin
};

export default function Stats() {
  const { t } = useLanguage();

  const localizedStats = [
    {
      figure: "+150",
      label: t("stats_investors"),
      iconName: "UserCheck"
    },
    {
      figure: "£18M+",
      label: t("stats_capital"),
      iconName: "Wallet"
    },
    {
      figure: "14%",
      label: t("stats_returns"),
      iconName: "TrendingUp"
    },
    {
      figure: "12",
      label: t("stats_locations"),
      iconName: "MapPin"
    }
  ];

  return (
    <section className="py-20 bg-brand-black relative border-t border-b border-white/5 overflow-hidden">
      {/* Absolute faint backdrop grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1d_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1d_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center"
          id="stats-counter-row"
        >
          {localizedStats.map((stat, index) => {
            const IconComponent = iconMap[stat.iconName] || TrendingUp;
            return (
              <div
                key={stat.label}
                className="flex flex-col items-center space-y-3"
              >
                {/* Round gold Icon circle */}
                <div className="w-11 h-11 rounded-full border border-brand-yellow/15 bg-brand-yellow/15 flex items-center justify-center text-brand-yellow mb-1 shadow-sm">
                  <IconComponent className="w-5 h-5" />
                </div>

                {/* Big figure with extreme bold tracking tight styling */}
                <span className="font-display text-4xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/65 tracking-tighter uppercase leading-none">
                  {stat.figure}
                </span>

                {/* Small tracking yellow bold description */}
                <span className="text-[9px] sm:text-[10px] font-sans font-bold tracking-[0.25em] text-brand-yellow uppercase">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
