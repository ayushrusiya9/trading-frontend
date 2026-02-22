import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const links = [
    { name: "Dashboard", path: "/dashboard", end: true },
    { name: "Orders", path: "/dashboard/orders" },
    { name: "Holdings", path: "/dashboard/holdings" },
    { name: "Positions", path: "/dashboard/positions" },
    { name: "Profile", path: "/dashboard/profile" },
  ];

  return (
    <aside className="w-64 bg-white/5 border-r border-white/10 p-6">
      <h2 className="text-xl font-bold mb-8">TradeX</h2>

      <div className="space-y-3">
        {links.map((link, idx) => (
          <NavLink
            key={idx}
            to={link.path}
            end={link.end || false}
            className={({ isActive }) =>
              `block px-4 py-3 rounded-xl font-medium transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}
