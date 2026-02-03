export default function EcosystemStrip() {
  const features = [
    {
      icon: "⚡",
      title: "Fast gameplay",
    },
    {
      icon: "🐸",
      title: "PepeCoin utility",
    },
    {
      icon: "🔗",
      title: "Onchain-friendly",
    },
    {
      icon: "🌐",
      title: "More networks soon",
    },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 border-y border-white/10 bg-gradient-to-r from-emerald-500/5 via-cyan-500/5 to-purple-500/5">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center gap-3"
            >
              <div className="text-4xl">{feature.icon}</div>
              <h3 className="text-sm font-semibold text-gray-300">
                {feature.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

