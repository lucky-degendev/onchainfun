"use client";

import Link from "next/link";
import { ReactNode } from "react";

interface ProductCardProps {
  name: string;
  description: string;
  features: string[];
  href: string;
  badge: string;
  badgeColor: "green" | "cyan";
  icon: ReactNode;
  accentColor: "green" | "cyan";
}

export default function ProductCard({
  name,
  description,
  features,
  href,
  badge,
  badgeColor,
  icon,
  accentColor,
}: ProductCardProps) {
  const badgeColors = {
    green: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    cyan: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
  };

  const cardBorderColors = {
    green: "border-emerald-500/20 hover:border-emerald-500/50",
    cyan: "border-cyan-500/20 hover:border-cyan-500/50",
  };

  const buttonColors = {
    green:
      "bg-emerald-600 hover:bg-emerald-500 shadow-emerald-500/30 hover:shadow-emerald-500/50",
    cyan: "bg-cyan-600 hover:bg-cyan-500 shadow-cyan-500/30 hover:shadow-cyan-500/50",
  };

  return (
    <div
      className={`group relative bg-gradient-to-br from-zinc-900 to-black rounded-2xl p-8 border-2 ${cardBorderColors[accentColor]} transition-all duration-300 hover:scale-105 hover:shadow-2xl overflow-hidden`}
    >
      {/* Background glow effect */}
      <div
        className={`absolute inset-0 ${
          accentColor === "green" ? "bg-emerald-500/5" : "bg-cyan-500/5"
        } opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
      />

      {/* Badge */}
      <div className="relative flex items-center justify-between mb-6">
        <span
          className={`px-3 py-1 rounded-full text-xs font-bold border ${badgeColors[badgeColor]} backdrop-blur-sm`}
        >
          {badge}
        </span>
      </div>

      {/* Icon */}
      <div className="relative mb-6 flex items-center gap-4">
        <div
          className={`w-16 h-16 rounded-xl ${
            accentColor === "green" ? "bg-emerald-500/10" : "bg-cyan-500/10"
          } flex items-center justify-center text-3xl transition-transform group-hover:scale-110 duration-300`}
        >
          {icon}
        </div>
        <h3 className="text-3xl font-bold text-white">{name}</h3>
      </div>

      {/* Description */}
      <p className="relative text-gray-400 mb-6 text-base leading-relaxed">
        {description}
      </p>

      {/* Features */}
      <ul className="relative space-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3 text-gray-300">
            <span
              className={`mt-1 ${
                accentColor === "green" ? "text-emerald-400" : "text-cyan-400"
              }`}
            >
              ✓
            </span>
            <span className="text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA Button */}
      <Link
        href={href}
        className={`relative block w-full py-3 px-6 rounded-xl ${buttonColors[accentColor]} text-white font-semibold text-center transition-all duration-200 hover:scale-105 shadow-lg`}
      >
        Open {name}
      </Link>
    </div>
  );
}

