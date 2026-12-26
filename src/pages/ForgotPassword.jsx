import { useState } from "react";

export default function ForgotPassword({ onBackToLogin }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    setError("");
    setSubmitted(true);
  }

  return (
    <section className="flex min-h-[100dvh] items-center justify-center bg-[#F6F7FA] px-6 py-10 text-[#14161B]">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-[30px] border border-[#C0C0C0]/60 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)] md:grid-cols-[0.95fr_1.05fr]">
        <aside className="flex flex-col justify-between bg-[#14161B] p-8 text-white md:p-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#FFD700]">
              PSU MediQueue / Asingan
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight">
              Forgot Password
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#C0C0C0]">
              Enter the email linked to your PSU MediQueue account and we will
              send a password reset link.
            </p>
          </div>

          <div className="mt-10 rounded-[15px] border border-white/10 bg-white/5 p-4 text-xs leading-relaxed text-[#C0C0C0]">
            <p className="font-mono uppercase tracking-wider text-white">
              Demo Mode
            </p>
            <p className="mt-1">
              No email is actually sent. Any valid email address will show the
              confirmation screen.
            </p>
          </div>
        </aside>

        <div className="p-8 md:p-10">
          <button
            type="button"
            onClick={onBackToLogin}
            className="rounded-[15px] border border-[#C0C0C0] bg-white px-4 py-2 text-sm font-medium text-[#14161B] transition hover:bg-[#E6E6FA]/50"
          >
            Back to Login
          </button>

          <p className="mt-8 font-mono text-xs uppercase tracking-widest text-[#333333]">
            Account Recovery
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#14161B]">
            Reset your password
          </h2>

          {submitted ? (
            <div className="mt-6 rounded-[15px] border border-[#C0C0C0]/50 bg-[#F6F7FA] p-4">
              <p className="text-sm leading-relaxed text-[#333333]">
                If an account exists for{" "}
                <strong className="font-semibold text-[#14161B]">
                  {email}
                </strong>
                , a password reset link has been sent (demo mode).
              </p>
              <button
                type="button"
                onClick={onBackToLogin}
                className="mt-4 w-full rounded-[15px] bg-[#50C878] px-5 py-3 text-sm font-semibold text-[#14161B] transition hover:brightness-95 active:translate-y-[-1px]"
              >
                Return to Sign In
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6">
              <p className="text-sm leading-relaxed text-[#333333]">
                Enter your PSU email to request a password reset link.
              </p>

              <div className="mt-5">
                <label
                  htmlFor="resetEmail"
                  className="block font-mono text-xs uppercase tracking-wider text-[#333333]"
                >
                  Email
                </label>
                <input
                  id="resetEmail"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  placeholder="name@psu.edu.ph"
                  className="mt-2 w-full rounded-[15px] border border-[#C0C0C0] bg-[#F6F7FA] px-4 py-3 text-sm text-[#14161B] outline-none transition focus:border-[#1240AB] focus:bg-white"
                />
              </div>

              {error && (
                <p className="mt-4 text-sm font-medium text-red-600">{error}</p>
              )}

              <button
                type="submit"
                className="mt-6 w-full rounded-[15px] bg-[#50C878] px-5 py-3.5 text-sm font-semibold text-[#14161B] transition hover:brightness-95 active:translate-y-[-1px]"
              >
                Send Reset Link
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
