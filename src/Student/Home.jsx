export default function Home({
  role,
  booking,
  onBookQueue,
  onViewQueue,
  onViewHistory,
  onViewProfile,
  onLogout,
}) {
  return (
    <div>
      <header>
        <h1>PSU MediQueue</h1>
        <p>Role: {role || "student"}</p>
        <button type="button" onClick={onViewProfile}>
          Profile
        </button>
        <button type="button" onClick={onLogout}>
          Logout
        </button>
      </header>

      <main>
        <h2>Active Booking</h2>
        {!booking ? (
          <p>You have no active clinic booking right now.</p>
        ) : (
          <div>
            <p>
              <strong>{booking.service}</strong> — {booking.date} (
              {booking.timeSlot})
            </p>
            <p>Status: {booking.status}</p>
          </div>
        )}

        <div>
          <button type="button" onClick={onBookQueue}>
            Book Queue
          </button>
          <button type="button" onClick={onViewQueue}>
            Queue Status
          </button>
          <button type="button" onClick={onViewHistory}>
            Visit History
          </button>
        </div>
      </main>
    </div>
  );
}