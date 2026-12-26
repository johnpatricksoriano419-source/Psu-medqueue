export default function VisitHistory({ bookings = [], onBack }) {
  const completedVisits = bookings.filter(
    (item) => item.status === "Completed"
  );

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
            PSU MediQueue / Visit History
          </span>
        </div>

        <div className="mt-8 rounded-[30px] border border-[#C0C0C0]/60 bg-white p-8 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
          <p className="font-mono text-xs uppercase tracking-widest text-[#333333]">
            Past Visits
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#14161B]">
            Visit History
          </h1>

          {completedVisits.length === 0 ? (
            <div className="mt-6 rounded-[15px] border border-[#C0C0C0]/50 bg-[#F6F7FA] p-6">
              <p className="text-sm leading-relaxed text-[#333333]">
                No completed clinic visits yet.
              </p>
            </div>
          ) : (
            <ul className="mt-6 space-y-4">
              {completedVisits.map((visit) => (
                <li
                  key={visit.id}
                  className="rounded-[15px] border border-[#C0C0C0]/50 bg-[#F6F7FA] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-[#333333]">
                        {visit.date} · {visit.timeSlot}
                      </p>
                      <strong className="mt-1 block text-lg font-bold text-[#14161B]">
                        {visit.service}
                      </strong>
                    </div>

                    <span className="inline-flex items-center rounded-[15px] bg-[#50C878] px-3 py-1 text-xs font-semibold uppercase text-[#14161B]">
                      {visit.status}
                    </span>
                  </div>

                  {visit.notes && (
                    <p className="mt-3 text-sm leading-relaxed text-[#333333]">
                      <span className="font-mono text-xs uppercase tracking-wider text-[#333333]">
                        Notes:{" "}
                      </span>
                      {visit.notes}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
