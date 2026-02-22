import AuthLayout from "../components/AuthLayout";

export default function ResetPassword() {
  return (
    <AuthLayout>
      <div className="w-full max-w-md bg-white/5 border border-white/10 rounded-2xl p-8 shadow-lg backdrop-blur-md">
        <h2 className="text-2xl font-bold">Reset Password</h2>
        <p className="text-white/60 mt-2 text-sm">
          Create a new password.
        </p>

        <form className="mt-6 space-y-4">
          <input
            type="password"
            placeholder="New Password"
            className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <button className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition font-semibold text-lg">
            Reset Password
          </button>
        </form>
      </div>
    </AuthLayout>
  );
}
