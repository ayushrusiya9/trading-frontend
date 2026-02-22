export default function DashboardHome() {
  const cards = [
    { title: "Orders", value: "12", desc: "All executed and pending orders." },
    { title: "Holdings", value: "8", desc: "Stocks you currently hold." },
    { title: "Positions", value: "4", desc: "Intraday positions running." },
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold">Dashboard Overview</h2>
      <p className="text-white/60 mt-2">
        Manage your portfolio like a professional trading platform.
      </p>

      <div className="grid grid-cols-3 gap-6 mt-8">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg backdrop-blur-md"
          >
            <h3 className="text-xl font-semibold">{card.title}</h3>
            <p className="text-white/60 mt-2 text-sm">{card.desc}</p>

            <p className="text-4xl font-bold mt-6 text-blue-400">
              {card.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
