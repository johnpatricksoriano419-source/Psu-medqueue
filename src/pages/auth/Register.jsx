import { useState } from "react";

export default function Register({ onRegister, onBackToLogin }) {
  const [formData, setFormData] = useState({
    fullName: "",
    studentId: "",
    program: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !formData.fullName.trim() ||
      !formData.studentId.trim() ||
      !formData.email.trim() ||
      !formData.password.trim()
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError("");
    onRegister({
      fullName: formData.fullName.trim(),
      studentId: formData.studentId.trim(),
      program: formData.program.trim(),
      email: formData.email.trim(),
      contactNumber: "",
    });
  }

  return (
    <section className="flex min-h-[100dvh] items-center justify-center bg-[#F6F7FA] px-6 py-10 text-[#14161B]">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-[30px] border border-[#C0C0C0]/60 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)] md:grid-cols-[0.85fr_1.15fr]">
        <aside className="flex flex-col justify-between bg-[#14161B] p-8 text-white md:p-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#FFD700]">
              PSU MediQueue / Asingan
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight">
              Create Account
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#C0C0C0]">
              Register your student details to book campus clinic appointments
              and track your queue tickets.
            </p>
          </div>

          <div className="mt-10 rounded-[15px] border border-white/10 bg-white/5 p-4 text-xs leading-relaxed text-[#C0C0C0]">
            <p className="font-mono uppercase tracking-wider text-white">
              Student Registration
            </p>
            <p className="mt-1">
              Use your PSU email address and student ID so clinic staff can
              match your records.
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
            New Student
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#14161B]">
            Register
          </h2>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="fullName"
                className="block font-mono text-xs uppercase tracking-wider text-[#333333]"
              >
                Full Name
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Juan Dela Cruz"
                className="mt-2 w-full rounded-[15px] border border-[#C0C0C0] bg-[#F6F7FA] px-4 py-3 text-sm text-[#14161B] outline-none transition focus:border-[#1240AB] focus:bg-white"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="studentId"
                  className="block font-mono text-xs uppercase tracking-wider text-[#333333]"
                >
                  Student ID
                </label>
                <input
                  id="studentId"
                  name="studentId"
                  type="text"
                  value={formData.studentId}
                  onChange={handleChange}
                  placeholder="24-0001"
                  className="mt-2 w-full rounded-[15px] border border-[#C0C0C0] bg-[#F6F7FA] px-4 py-3 font-mono text-sm text-[#14161B] outline-none transition focus:border-[#1240AB] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="program"
                  className="block font-mono text-xs uppercase tracking-wider text-[#333333]"
                >
                  Program / Year
                </label>
                <input
                  id="program"
                  name="program"
                  type="text"
                  value={formData.program}
                  onChange={handleChange}
                  placeholder="BSIT - 2nd Year"
                  className="mt-2 w-full rounded-[15px] border border-[#C0C0C0] bg-[#F6F7FA] px-4 py-3 text-sm text-[#14161B] outline-none transition focus:border-[#1240AB] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="regEmail"
                className="block font-mono text-xs uppercase tracking-wider text-[#333333]"
              >
                Email
              </label>
              <input
                id="regEmail"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@psu.edu.ph"
                className="mt-2 w-full rounded-[15px] border border-[#C0C0C0] bg-[#F6F7FA] px-4 py-3 text-sm text-[#14161B] outline-none transition focus:border-[#1240AB] focus:bg-white"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="regPassword"
                  className="block font-mono text-xs uppercase tracking-wider text-[#333333]"
                >
                  Password
                </label>
                <input
                  id="regPassword"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create password"
                  className="mt-2 w-full rounded-[15px] border border-[#C0C0C0] bg-[#F6F7FA] px-4 py-3 text-sm text-[#14161B] outline-none transition focus:border-[#1240AB] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block font-mono text-xs uppercase tracking-wider text-[#333333]"
                >
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  className="mt-2 w-full rounded-[15px] border border-[#C0C0C0] bg-[#F6F7FA] px-4 py-3 text-sm text-[#14161B] outline-none transition focus:border-[#1240AB] focus:bg-white"
                />
              </div>
            </div>

            {error && (
              <p className="text-sm font-medium text-red-600">{error}</p>
            )}

            <button
              type="submit"
              className="mt-2 w-full rounded-[15px] bg-[#50C878] px-5 py-3.5 text-sm font-semibold text-[#14161B] transition hover:brightness-95 active:translate-y-[-1px]"
            >
              Register
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
