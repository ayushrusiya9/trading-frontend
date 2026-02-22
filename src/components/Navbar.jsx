import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-10 py-5 border-b border-white/10 bg-black/20 backdrop-blur-md">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-blue-600 text-white font-bold">
          T
        </div>
        <h1 className="text-xl font-semibold tracking-wide">TradeX</h1>
      </div>

      <div className="flex items-center gap-5 text-white/80 font-medium">
        <Link to="/" className="hover:text-white transition">
          Home
        </Link>
        <Link to="/login" className="hover:text-white transition">
          Login
        </Link>
        <Link
          to="/signup"
          className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 transition text-white"
        >
          Signup
        </Link>
      </div>
    </nav>
  );
}
