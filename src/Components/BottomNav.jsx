const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "book", label: "Book" },
  { id: "queue", label: "Queue" },
  { id: "history", label: "History" },
  { id: "profile", label: "Profile" },
];

export default function BottomNav({ activeScreen, onNavigate }) {
  return (
    <nav
      aria-label="Student navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#C0C0C0]/60 bg-white/95 backdrop-blur"
    >
      <div className="mx-auto grid max-w-3xl grid-cols-5 gap-1 px-2 py-2">
        {NAV_ITEMS.map((item) => {
          const isActive = activeScreen === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? "page" : undefined}
              className={
                isActive
                  ? "rounded-[15px] bg-[#1240AB] px-2 py-2 text-xs font-semibold text-white transition"
                  : "rounded-[15px] px-2 py-2 text-xs font-medium text-[#14161B] transition hover:bg-[#E6E6FA]/60"
              }
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}