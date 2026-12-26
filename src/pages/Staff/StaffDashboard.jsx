const STATUS_OPTIONS = ["Waiting", "In Consultation", "Completed"];

export default function StaffDashboard({
  role,
  bookings,
  onUpdateStatus,
  onOpenQueue,
  onLogout,
}) {
  return (
    <section className="min-h-[100dvh] bg-[#F6F7FA] px-6 py-10 text-[#14161B]">
      <div className="mx-auto max-w-5xl">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#C0C0C0]/60 pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#333333]">
              PSU MediQueue / Staff Console
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#14161B]">
              Clinic Queue Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-5">
            <span className="font-mono text-xs uppercase tracking-wider text-[#333333]">
              Role: {role || "staff"}
            </span>
            <button
             type="button"
             onClick={onOpenQueue}
             className="rounded-[15px] bg-[#1240AB] px-4 py-2 text-sm font-medium text-white transition hover:brightness-95"
             >
              Open Queue View
            </button>

            <button
              type="button"
              onClick={onLogout}
              className="rounded-[15px] border border-[#C0C0C0] bg-white px-4 py-2 text-sm font-medium text-[#14161B] transition hover:bg-[#E6E6FA]/50"
            >
              Logout
            </button>
          </div>
        </header>

        <div className="mt-8 space-y-5">
          {bookings.length === 0 ? (
            <div className="rounded-[30px] border border-[#C0C0C0]/60 bg-white p-8 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
              <p className="font-mono text-xs uppercase tracking-widest text-[#333333]">
                Queue Feed
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#14161B]">
                No active student bookings yet
              </h2>
              <p className="mt-2 text-sm text-[#333333]">
                Sign in as a student, book an appointment in Book Queue, then
                return here to manage tickets.
              </p>
            </div>
          ) : (
            bookings.map((item, index) => (
              <div
                key={item.id}
                className="grid gap-6 rounded-[30px] border border-[#C0C0C0]/60 bg-white p-8 shadow-[0_2px_12px_rgba(0,0,0,0.06)] md:grid-cols-[1.2fr_0.8fr]"
              >
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#333333]">
                    Ticket #{index + 1}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-[#1240AB]">
                    {item.service}
                  </h2>

                  <dl className="mt-4 space-y-2 text-sm">
                    <div>
                      <dt className="font-mono text-xs uppercase text-[#333333]">
                        Schedule
                      </dt>
                      <dd className="font-mono font-medium text-[#14161B]">
                        {item.date} · {item.timeSlot}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs uppercase text-[#333333]">
                        Current Status
                      </dt>
                      <dd className="font-semibold text-[#14161B]">
                        {item.status}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs uppercase text-[#333333]">
                        Symptoms / Notes
                      </dt>
                      <dd className="text-[#333333]">
                        {item.notes || "No additional notes provided."}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="flex flex-col justify-center gap-3 rounded-[20px] bg-[#14161B] p-6 text-white">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#FFD700]">
                    Update Status
                  </p>
                  {STATUS_OPTIONS.map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => onUpdateStatus(item.id, status)}
                      className={
                        item.status === status
                          ? "rounded-[15px] bg-[#50C878] px-4 py-3 text-sm font-semibold text-[#14161B]"
                          : "rounded-[15px] border border-[#C0C0C0]/40 px-4 py-3 text-sm font-medium text-white transition hover:bg-white/10"
                      }
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}