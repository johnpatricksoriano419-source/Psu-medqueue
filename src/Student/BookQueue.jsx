import { useState } from "react";

const SERVICES = ["Checkup", "Medicine", "Consult"];
const DATES = ["Mon 25", "Tue 26", "Wed 27", "Thu 28", "Fri 29"];
const TIME_SLOTS = ["8:30 AM", "9:00 AM", "10:30 AM", "1:30 PM"];

export default function BookQueue({ onBack, onConfirm }) {
  const [service, setService] = useState("Checkup");
  const [date, setDate] = useState("Tue 26");
  const [timeSlot, setTimeSlot] = useState("9:00 AM");
  const [notes, setNotes] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onConfirm({
      service,
      date,
      timeSlot,
      notes,
      status: "Waiting",
    });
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
            PSU MediQueue / Book Queue
          </span>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 grid gap-6 md:grid-cols-[1.2fr_0.8fr]"
        >
          <div className="space-y-6 rounded-[30px] border border-[#C0C0C0]/60 bg-white p-8 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#333333]">
                New Appointment
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#14161B]">
                Book a Clinic Queue
              </h1>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#333333]">
                Service
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SERVICES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setService(item)}
                    className={
                      service === item
                        ? "rounded-[15px] bg-[#1240AB] px-4 py-2.5 text-sm font-semibold text-white transition"
                        : "rounded-[15px] border border-[#C0C0C0] bg-white px-4 py-2.5 text-sm font-medium text-[#14161B] transition hover:bg-[#E6E6FA]/50"
                    }
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#333333]">
                Date
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {DATES.map((day) => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setDate(day)}
                    className={
                      date === day
                        ? "rounded-[15px] bg-[#1240AB] px-4 py-2.5 font-mono text-sm font-semibold text-white transition"
                        : "rounded-[15px] border border-[#C0C0C0] bg-white px-4 py-2.5 font-mono text-sm font-medium text-[#14161B] transition hover:bg-[#E6E6FA]/50"
                    }
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#333333]">
                Time Slot
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTimeSlot(slot)}
                    className={
                      timeSlot === slot
                        ? "rounded-[15px] bg-[#1240AB] px-4 py-2.5 font-mono text-sm font-semibold text-white transition"
                        : "rounded-[15px] border border-[#C0C0C0] bg-white px-4 py-2.5 font-mono text-sm font-medium text-[#14161B] transition hover:bg-[#E6E6FA]/50"
                    }
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="notes"
                className="block font-mono text-xs uppercase tracking-wider text-[#333333]"
              >
                Symptoms / Notes (Optional)
              </label>
              <textarea
                id="notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Briefly describe what you feel or need from the clinic"
                className="mt-3 w-full rounded-[15px] border border-[#C0C0C0] bg-[#F6F7FA] p-4 text-sm text-[#14161B] outline-none transition focus:border-[#1240AB] focus:bg-white"
              />
            </div>
          </div>

          <aside className="flex flex-col justify-between rounded-[30px] bg-[#14161B] p-8 text-white shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#FFD700]">
                Booking Summary
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight">
                {service}
              </h2>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="rounded-[15px] border border-white/10 bg-white/5 p-4">
                  <dt className="font-mono text-xs uppercase text-[#C0C0C0]">
                    Schedule
                  </dt>
                  <dd className="mt-1 font-mono text-base font-medium text-white">
                    {date} · {timeSlot}
                  </dd>
                </div>

                <div className="rounded-[15px] border border-white/10 bg-white/5 p-4">
                  <dt className="font-mono text-xs uppercase text-[#C0C0C0]">
                    Notes
                  </dt>
                  <dd className="mt-1 text-sm text-white/90">
                    {notes ? notes : "No additional notes yet."}
                  </dd>
                </div>
              </dl>
            </div>

            <button
              type="submit"
              className="mt-8 w-full rounded-[15px] bg-[#50C878] px-5 py-3.5 text-sm font-semibold text-[#14161B] transition hover:brightness-95 active:translate-y-[-1px]"
            >
              Confirm Booking
            </button>
          </aside>
        </form>
      </div>
    </section>
  );
}