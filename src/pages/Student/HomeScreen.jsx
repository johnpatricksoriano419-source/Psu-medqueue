export default function HomeScreen({
  role,
  booking,
  onLogout,
  onBookQueue,
  onViewQueue,
  onViewProfile,
}) {
  return (
    <section className="min-h-[100dvh] bg-[#F6F7FA] px-6 py-10 text-[#14161B]">
      <div className="mx-auto max-w-5xl">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#C0C0C0]/60 pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#333333]">
              PSU MediQueue / Asingan
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#14161B]">
              Student Clinic Portal
            </h1>
          </div>

          <div className="flex items-center gap-5">
            <span className="font-mono text-xs uppercase tracking-wider text-[#333333]">
              Role: {role || "student"}
            </span>
            <button
              type="button"
              onClick={onLogout}
              className="rounded-[15px] border border-[#C0C0C0] bg-white px-4 py-2 text-sm font-medium text-[#14161B] transition hover:bg-[#E6E6FA]/50"
            >
              Logout
            </button>
            <button
               type="button"
               onClick={onViewProfile}
               className="rounded-[15px] border border-[#C0C0C0] bg-white px-4 py-2 text-sm font-medium text-[#14161B] transition hover:bg-[#E6E6FA]/50"
             >
               Profile
            </button>
          </div>
        </header>

        <div className="mt-8 grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[30px] bg-[#14161B] p-8 text-white shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
            <p className="font-mono text-xs uppercase tracking-widest text-[#FFD700]">
              Quick Actions
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight">
              Schedule your next clinic visit
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#C0C0C0]">
              Pumili ng service, date, at time slot para makakuha ng queue
              ticket, o silipin ang kasalukuyang status ng appointment mo.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onBookQueue}
                className="rounded-[15px] bg-[#1240AB] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-95 active:translate-y-[-1px]"
              >
                Book Queue
              </button>

              <button
                type="button"
                onClick={onViewQueue}
                className="rounded-[15px] bg-[#50C878] px-5 py-3 text-sm font-semibold text-[#14161B] transition hover:brightness-95 active:translate-y-[-1px]"
              >
                View Queue Status
              </button>
            </div>
          </div>

          <aside className="rounded-[30px] border border-[#C0C0C0]/60 bg-white p-8 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
            <p className="font-mono text-xs uppercase tracking-widest text-[#333333]">
              Active Booking
            </p>

            {booking ? (
              <dl className="mt-4 space-y-3">
                <div>
                  <dt className="font-mono text-xs uppercase text-[#333333]">
                    Service
                  </dt>
                  <dd className="text-lg font-bold text-[#1240AB]">
                    {booking.service}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-xs uppercase text-[#333333]">
                    Schedule
                  </dt>
                  <dd className="font-mono text-sm font-medium text-[#14161B]">
                    {booking.date} · {booking.timeSlot}
                  </dd>
                </div>
                {booking.notes && (
                  <div>
                    <dt className="font-mono text-xs uppercase text-[#333333]">
                      Notes
                    </dt>
                    <dd className="text-sm text-[#333333]">{booking.notes}</dd>
                  </div>
                )}
              </dl>
            ) : (
              <p className="mt-4 text-sm leading-relaxed text-[#333333]">
                Wala pang active booking. I-click ang{" "}
                <span className="font-semibold text-[#14161B]">Book Queue</span>{" "}
                para magsimula.
              </p>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}