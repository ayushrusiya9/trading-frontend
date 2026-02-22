import { Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";

export default function ForgotPassword() {
  return (
    <AuthLayout>
      <div className="w-full max-w-md bg-white/5 border border-white/10 rounded-2xl p-8 shadow-lg backdrop-blur-md">
        <h2 className="text-2xl font-bold">Forgot Password</h2>
        <p className="text-white/60 mt-2 text-sm">
          Enter your email to receive OTP.
        </p>

        <form className="mt-6 space-y-4">
          <input
            type="email"
            placeholder="Enter Email"
            className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <button className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition font-semibold text-lg">
            Send OTP
          </button>
        </form>

        <p className="mt-5 text-sm text-white/60">
          Back to{" "}
          <Link to="/login" className="text-blue-400 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
