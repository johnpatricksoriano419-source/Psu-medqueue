import { useState } from "react";

export default function ProfileScreen({
  role,
  profile,
  onSaveProfile,
  onBack,
  onLogout,
}) {
  const [formData, setFormData] = useState({
    fullName: profile?.fullName || "",
    studentId: profile?.studentId || "",
    program: profile?.program || "",
    email: profile?.email || "",
    contactNumber: profile?.contactNumber || "",
  });
  const [savedMessage, setSavedMessage] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setSavedMessage("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSaveProfile(formData);
    setSavedMessage("Profile updated.");
  }

  return (
    <section className="min-h-[100dvh] bg-[#F6F7FA] px-6 py-10 text-[#14161B]">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="rounded-[15px] border border-[#C0C0C0] bg-white px-4 py-2 text-sm font-medium text-[#14161B] transition hover:bg-[#E6E6FA]/50"
          >
            Back to Home
          </button>

          <span className="font-mono text-xs uppercase tracking-widest text-[#333333]">
            PSU MediQueue / Profile
          </span>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-[0.85fr_1.15fr]">
          <aside className="flex flex-col justify-between rounded-[30px] bg-[#14161B] p-8 text-white shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#FFD700]">
                Account Overview
              </p>
              <h1 className="mt-2 text-2xl font-bold tracking-tight">
                {formData.fullName || "Student Account"}
              </h1>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#C0C0C0]">
                Role: {role || "student"}
              </p>

              <dl className="mt-6 space-y-3 text-sm">
                <div className="rounded-[15px] border border-white/10 bg-white/5 p-4">
                  <dt className="font-mono text-xs uppercase text-[#C0C0C0]">
                    Student ID
                  </dt>
                  <dd className="mt-1 font-mono text-white">
                    {formData.studentId || "Not set"}
                  </dd>
                </div>

                <div className="rounded-[15px] border border-white/10 bg-white/5 p-4">
                  <dt className="font-mono text-xs uppercase text-[#C0C0C0]">
                    Program
                  </dt>
                  <dd className="mt-1 text-white">
                    {formData.program || "Not set"}
                  </dd>
                </div>
              </dl>
            </div>

            <button
              type="button"
              onClick={onLogout}
              className="mt-8 w-full rounded-[15px] border border-[#C0C0C0]/40 bg-transparent px-4 py-3 text-sm font-medium text-white transition hover:bg-white/10"
            >
              Logout
            </button>
          </aside>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-[30px] border border-[#C0C0C0]/60 bg-white p-8 shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#333333]">
                Personal Details
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#14161B]">
                Edit Profile
              </h2>
            </div>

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
                placeholder="e.g. Juan Dela Cruz"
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
                htmlFor="email"
                className="block font-mono text-xs uppercase tracking-wider text-[#333333]"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@psu.edu.ph"
                className="mt-2 w-full rounded-[15px] border border-[#C0C0C0] bg-[#F6F7FA] px-4 py-3 text-sm text-[#14161B] outline-none transition focus:border-[#1240AB] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="contactNumber"
                className="block font-mono text-xs uppercase tracking-wider text-[#333333]"
              >
                Contact Number
              </label>
              <input
                id="contactNumber"
                name="contactNumber"
                type="tel"
                value={formData.contactNumber}
                onChange={handleChange}
                placeholder="09XX XXX XXXX"
                className="mt-2 w-full rounded-[15px] border border-[#C0C0C0] bg-[#F6F7FA] px-4 py-3 font-mono text-sm text-[#14161B] outline-none transition focus:border-[#1240AB] focus:bg-white"
              />
            </div>

            {savedMessage && (
              <p className="text-sm font-medium text-[#1240AB]">
                {savedMessage}
              </p>
            )}

            <button
              type="submit"
              className="mt-2 w-full rounded-[15px] bg-[#50C878] px-5 py-3.5 text-sm font-semibold text-[#14161B] transition hover:brightness-95 active:translate-y-[-1px]"
            >
              Save Changes
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}