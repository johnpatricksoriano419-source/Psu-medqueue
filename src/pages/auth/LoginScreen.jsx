import { useState } from "react";

export default function LoginScreen({ setRole, setScreen, onForgotPassword, onRegister}) {
  const [selectedRole, setSelectedRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Please enter both your email and password.");
      return;
    }

    setError("");
    setRole(selectedRole);
    setScreen(selectedRole === "staff" ? "Staff" : "home");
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
              Campus Clinic Queue Portal
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#C0C0C0]">
              Book appointments, check live queue status, and manage clinic
              tickets in one place.
            </p>
          </div>
        </aside>

        <form onSubmit={handleSubmit} className="p-8 md:p-10">
          <p className="font-mono text-xs uppercase tracking-widest text-[#333333]">
            Sign In
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#14161B]">
            Welcome back
          </h2>

          <div className="mt-6">
            <p className="font-mono text-xs uppercase tracking-wider text-[#333333]">
              Continue as
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {["student", "staff"].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSelectedRole(item)}
                  className={
                    selectedRole === item
                      ? "rounded-[15px] bg-[#1240AB] px-4 py-2.5 text-sm font-semibold capitalize text-white transition"
                      : "rounded-[15px] border border-[#C0C0C0] bg-white px-4 py-2.5 text-sm font-medium capitalize text-[#14161B] transition hover:bg-[#E6E6FA]/50"
                  }
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block font-mono text-xs uppercase tracking-wider text-[#333333]"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@psu.edu.ph"
                className="mt-2 w-full rounded-[15px] border border-[#C0C0C0] bg-[#F6F7FA] px-4 py-3 text-sm text-[#14161B] outline-none transition focus:border-[#1240AB] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block font-mono text-xs uppercase tracking-wider text-[#333333]"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="mt-2 w-full rounded-[15px] border border-[#C0C0C0] bg-[#F6F7FA] px-4 py-3 text-sm text-[#14161B] outline-none transition focus:border-[#1240AB] focus:bg-white"
              />
               <div className="mt-2 flex justify-end"/>
                <button
                  type="button"
                  onClick={onForgotPassword}
                  className="text-xs font-medium text-[#1240AB] hover:underline"
                >
                  Forgot password?
                </button>
            </div>
          </div>

          {error && (
            <p className="mt-4 text-sm font-medium text-red-600">{error}</p>
          )}

          <button
            type="submit"
            className="mt-6 w-full rounded-[15px] bg-[#50C878] px-5 py-3.5 text-sm font-semibold text-[#14161B] transition hover:brightness-95 active:translate-y-[-1px]"
          >
            Sign In as {selectedRole === "staff" ? "Staff" : "Student"}
          </button>
          <p className="mt-4 text-center text-sm text-[#333333]">
            Don&apos;t have an account?{" "}
           <button
            type="button"
            onClick={onRegister}
            className="font-semibold text-[#1240AB] hover:underline"
             >
              Register
            </button>
          </p>
        </form>
      </div>
    </section>
  );
}