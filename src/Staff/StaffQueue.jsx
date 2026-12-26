const STATUS_STYLES = {
  Waiting: "bg-[#FFD700] text-[#14161B]",
  "In Consultation": "bg-[#1240AB] text-white",
  Completed: "bg-[#50C878] text-[#14161B]",
};

export default function StaffQueue({
  bookings = [],
  onUpdateStatus,
  onBack,
}) {
  const activeQueue = bookings.filter((item) => item.status !== "Completed");

  return (
    <section className="min-h-[100dvh] bg-[#F6F7FA] px-6 py-10 text-[#14161B]">
      <div className="mx-auto max-w-5xl">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#C0C0C0]/60 pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#333333]">
              PSU MediQueue / Staff Console
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#14161B]">
              Active Queue
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="font-mono text-xs uppercase tracking-wider text-[#333333]">
              Active tickets: {activeQueue.length}
            </span>
            <button
              type="button"
              onClick={onBack}
              className="rounded-[15px] border border-[#C0C0C0] bg-white px-4 py-2 text-sm font-medium text-[#14161B] transition hover:bg-[#E6E6FA]/50"
            >
              Back to Dashboard
            </button>
          </div>
        </header>

        <div className="mt-8">
          {activeQueue.length === 0 ? (
            <div className="rounded-[30px] border border-[#C0C0C0]/60 bg-white p-8 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
              <p className="font-mono text-xs uppercase tracking-widest text-[#333333]">
                Queue Feed
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#14161B]">
                No active tickets in queue
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#333333]">
                New student bookings will appear here as soon as they are
                submitted.
              </p>
            </div>
          ) : (
            <ul className="space-y-6">
              {activeQueue.map((item, index) => (
                <li
                  key={item.id}
                  className="rounded-[30px] border border-[#C0C0C0]/60 bg-white p-8 shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-mono text-xs uppercase tracking-widest text-[#333333]">
                        Ticket #{index + 1}
                      </p>
                      <h2 className="mt-2 break-words text-2xl font-bold tracking-tight text-[#1240AB]">
                        {item.service}
                      </h2>
                    </div>

                    <span
                      className={`inline-flex items-center rounded-[15px] px-3 py-1 text-xs font-semibold uppercase ${
                        STATUS_STYLES[item.status] ||
                        "border border-[#C0C0C0] bg-white text-[#333333]"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-[15px] border border-[#C0C0C0]/50 bg-[#F6F7FA] p-4">
                      <dt className="font-mono text-xs uppercase text-[#333333]">
                        Schedule
                      </dt>
                      <dd className="mt-1 font-mono text-sm font-medium text-[#14161B]">
                        {item.date} · {item.timeSlot}
                      </dd>
                    </div>

                    <div className="rounded-[15px] border border-[#C0C0C0]/50 bg-[#F6F7FA] p-4">
                      <dt className="font-mono text-xs uppercase text-[#333333]">
                        Symptoms / Notes
                      </dt>
                      <dd className="mt-1 break-words text-sm leading-relaxed text-[#14161B]">
                        {item.notes || "No additional notes provided."}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap gap-3">
                    {item.status === "Waiting" && (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateStatus(item.id, "In Consultation")
                        }
                        className="rounded-[15px] bg-[#1240AB] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-95 active:translate-y-[-1px]"
                      >
                        Call Next
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(item.id, "Completed")}
                      className="rounded-[15px] bg-[#50C878] px-5 py-3 text-sm font-semibold text-[#14161B] transition hover:brightness-95 active:translate-y-[-1px]"
                    >
                      Mark Completed
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
