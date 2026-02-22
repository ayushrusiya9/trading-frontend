import AuthLayout from "../components/AuthLayout";

export default function VerifyOtp() {
  return (
    <AuthLayout>
      <div className="w-full max-w-md bg-white/5 border border-white/10 rounded-2xl p-8 shadow-lg backdrop-blur-md">
        <h2 className="text-2xl font-bold">Verify OTP</h2>
        <p className="text-white/60 mt-2 text-sm">
          Enter OTP sent to your email.
        </p>

        <form className="mt-6 space-y-4">
          <input
            type="text"
            placeholder="Enter OTP"
            className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <button className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition font-semibold text-lg">
            Verify OTP
          </button>
        </form>
      </div>
    </AuthLayout>
  );
}
