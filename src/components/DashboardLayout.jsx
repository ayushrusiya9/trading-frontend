import { Outlet, Link, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import { useAuth } from "../context/AuthContext";

export default function DashboardLayout() {
  const { logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#050b1b] via-[#050814] to-black text-white flex">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <header className="flex items-center justify-between px-8 py-5 border-b border-white/10 bg-black/20 backdrop-blur-md">
          <h1 className="text-xl font-semibold">Dashboard</h1>

          <div className="flex gap-3">
            <Link
              to="/dashboard/orders"
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 transition font-medium"
            >
              Orders
            </Link>

            <button
              onClick={handleLogout}
              className="px-5 py-2 rounded-xl border border-white/20 hover:bg-white/10 transition font-medium"
            >
              Logout
            </button>
          </div>
        </header>

        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
