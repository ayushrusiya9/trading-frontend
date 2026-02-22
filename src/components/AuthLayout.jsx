import Navbar from "./Navbar";
import Footer from "./Footer";

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#050b1b] via-[#050814] to-black text-white flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-5 py-10">
        {children}
      </main>
      <Footer />
    </div>
  );
}
