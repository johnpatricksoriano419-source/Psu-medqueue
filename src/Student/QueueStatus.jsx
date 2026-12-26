export default function QueueStatus({
  booking,
  onBack,
  onBookAgain,
  onCancelBooking,
}) {
  if (!booking) {
    return (
      <section className="min-h-[100dvh] bg-[#F6F7FA] text-[#14161B] px-6 py-10">
        <div className="mx-auto max-w-3xl">
          <button
            type="button"
            onClick={onBack}
            className="rounded-[15px] border border-[#C0C0C0] bg-white px-4 py-2 text-sm font-medium text-[#14161B] transition hover:bg-[#E6E6FA]/50"
          >
            Back to Home
          </button>

          <div className="mt-8 rounded-[30px] border border-[#C0C0C0]/60 bg-white p-8 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
            <p className="font-mono text-xs uppercase tracking-widest text-[#333333]">
              Queue Status
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#14161B]">
              No active queue ticket
            </h1>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#333333]">
              You have no clinic appointment right now. Book a slot first to get
              your active ticket at PSU MediQueue.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onBookAgain}
                className="rounded-[15px] bg-[#1240AB] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-95 active:translate-y-[-1px]"
              >
                Book Queue
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const statusLabel = booking.status || "Waiting";

  return (
    <section className="min-h-[100dvh] bg-[#F6F7FA] text-[#14161B] px-6 py-10">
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
            PSU MediQueue / Asingan
          </span>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[30px] border border-[#C0C0C0]/60 bg-white p-8 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
            <p className="font-mono text-xs uppercase tracking-widest text-[#333333]">
              Current Status
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#14161B]">
              {statusLabel}
            </h1>
            <p className="mt-2 text-sm text-[#333333]">
              Your ticket is synced with the app&apos;s central booking state.
            </p>

            <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-[15px] border border-[#C0C0C0]/50 bg-[#F6F7FA] p-4">
                <dt className="font-mono text-xs uppercase text-[#333333]">
                  Service
                </dt>
                <dd className="mt-1 text-lg font-bold text-[#1240AB]">
                  {booking.service}
                </dd>
              </div>

              <div className="rounded-[15px] border border-[#C0C0C0]/50 bg-[#F6F7FA] p-4">
                <dt className="font-mono text-xs uppercase text-[#333333]">
                  Schedule
                </dt>
                <dd className="mt-1 font-mono text-base font-medium text-[#14161B]">
                  {booking.date} · {booking.timeSlot}
                </dd>
              </div>
            </dl>

            <div className="mt-4 rounded-[15px] border border-[#C0C0C0]/50 bg-white p-4">
              <p className="font-mono text-xs uppercase text-[#333333]">
                Symptoms / Notes
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#14161B]">
                {booking.notes ? booking.notes : "No additional notes provided."}
              </p>
            </div>
          </div>

          <aside className="flex flex-col justify-between rounded-[30px] bg-[#14161B] p-8 text-white shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#FFD700]">
                Clinic Reminder
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight">
                Be at the clinic 10 mins early
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C0C0C0]">
                Prepare your student ID and check for updates from the staff
                queue console.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <button
                type="button"
                onClick={onBookAgain}
                className="rounded-[15px] bg-[#50C878] px-5 py-3 text-sm font-semibold text-[#14161B] transition hover:brightness-95 active:translate-y-[-1px]"
              >
                Update / Book Another
              </button>

              <button
                type="button"
                onClick={onCancelBooking}
                className="rounded-[15px] border border-[#C0C0C0]/50 bg-transparent px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Cancel Booking
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}