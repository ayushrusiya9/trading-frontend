import { Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";

export default function Landing() {
  return (
    <AuthLayout>
      <div className="max-w-4xl text-center">
        <h1 className="text-5xl font-bold leading-tight">
        Lorem ipsum dolor sit amet.
        </h1>

        <p className="mt-5 text-white/60 text-lg">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloribus, ab!
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            to="/signup"
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition font-semibold"
          >
            Get Started
          </Link>

          <Link
            to="/login"
            className="px-6 py-3 rounded-xl border border-white/20 hover:bg-white/10 transition font-semibold"
          >
            Login
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
