import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* <Navbar /> */}

      <Hero />

      {/* Product Cards Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Choose Your Game
            </h2>
            <p className="text-lg text-gray-400">
              Two ways to play, one platform to win
            </p>
          </div>

          {/* Product Cards Grid */}
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* PepeCasino Card */}
            <ProductCard
              name="PepeCasino"
              description="Experience fast-paced casino mini-games with instant wins and provably fair outcomes."
              features={[
                "Classic games: Dice, Plinko, Crash & more",
                "Instant gameplay with PepeCoin",
                "Provably fair & transparent",
              ]}
              href="/pepegames"
              badge="Live"
              badgeColor="green"
              accentColor="green"
              icon={
                <svg
                  className="w-8 h-8 text-emerald-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              }
            />

            {/* PepePrediction Card */}
            <ProductCard
              name="PepePrediction"
              description="Make predictions on real-world events and market trends. Win big with your insights."
              features={[
                "Predict crypto prices, sports & events",
                "Community-driven markets",
                "Low-fee, high-reward predictions",
              ]}
              href="/pepepredict"
              badge="Live"
              badgeColor="cyan"
              accentColor="cyan"
              icon={
                <svg
                  className="w-8 h-8 text-cyan-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
                  />
                </svg>
              }
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
