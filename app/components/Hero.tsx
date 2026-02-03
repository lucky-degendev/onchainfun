"use client";

import Button from "./Button";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 pt-16">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl"
          style={{
            animation: "blob 40s infinite",
          }}
        />
        <div
          className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"
          style={{
            animation: "blob 35s infinite 5s",
          }}
        />
        <div
          className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"
          style={{
            animation: "blob 45s infinite 10s",
          }}
        />
      </div>

      {/* Floating Coins */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute text-4xl"
            style={{
              left: `${(i * 15) % 100}%`,
              top: `${(i * 20) % 80}%`,
              animation: `float ${15 + i * 2}s infinite ${i * 2}s`,
            }}
          >
            🪙
          </div>
        ))}
      </div>

      {/* Content */}
      <div
        className="relative z-10 max-w-5xl mx-auto text-center"
        style={{
          animation: "fadeInUp 1s ease-out",
        }}
      >
        {/* Headline */}
        <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight">
          <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
            OnchainFun
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl sm:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
          Onchain games & prediction powered by PepeCoin
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <Button href="/pepegames" variant="casino">
            Play PepeCasino
          </Button>
          <Button href="/pepepredict" variant="prediction">
            Try PepePrediction
          </Button>
        </div>

        {/* Supporting Text */}
        <p className="text-sm text-gray-500">
          More coming soon: Dash chain, Poker, and more.
        </p>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}

