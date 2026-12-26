import { useState } from "react";
import LoginScreen from "./pages/auth/LoginScreen";
import HomeScreen from "./pages/Student/HomeScreen";
import StaffDashboard from "./pages/Staff/StaffDashboard";
import BookQueue from "./Student/BookQueue";
import QueueStatus from "./Student/QueueStatus";
import ProfileScreen from "./Student/Profile";
import StaffQueue from "./Staff/StaffQueue";
import ForgotPassword from "./pages/ForgotPassword";
import VisitHistory from "./Student/VisitHistory";
import Register from "./pages/auth/Register";
import BottomNav from "./Components/BottomNav";

export default function App() {
  const [role, setRole] = useState(null);
  const [screen, setScreen] = useState("login");
  const [bookings, setBookings] = useState([]);

  const [profile, setProfile] = useState({
    fullName: "",
    studentId: "",
    program: "",
    email: "",
    contactNumber: "",
  });

  // Latest booking for the student view
  const activeBooking = bookings[bookings.length - 1] || null;

  function handleLogout() {
    setRole(null);
    setScreen("login");
  }

  function handleConfirmBooking(data) {
    const newBooking = {
      ...data,
      id: Date.now(),
      status: "Waiting",
    };
    setBookings((prev) => [...prev, newBooking]);
    setScreen("home");
  }

  function handleCancelBooking(id) {
    setBookings((prev) => prev.filter((item) => item.id !== id));
  }

  function handleUpdateStatus(id, nextStatus) {
    setBookings((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: nextStatus } : item
      )
    );
  }

  function handleRegister(newProfile) {
    setProfile(newProfile);
    setRole("student");
    setScreen("home");
  }
    const STUDENT_SCREENS = ["home", "book", "queue", "history", "profile"];

  function renderStudentView(content) {
    return (
      <div className="min-h-[100dvh] bg-[#F6F7FA] pb-24">
        {content}
        {role === "student" && STUDENT_SCREENS.includes(screen) && (
          <BottomNav activeScreen={screen} onNavigate={setScreen} />
        )}
      </div>
    );
  }

  if (screen === "login") {
    return (
      <LoginScreen
        setRole={setRole}
        setScreen={setScreen}
        onForgotPassword={() => setScreen("forgot")}
        onRegister={() => setScreen("register")}
      />
    );
  }

  if (screen === "forgot") {
    return <ForgotPassword onBackToLogin={() => setScreen("login")} />;
  }

  if (screen === "register") {
    return (
      <Register
        onRegister={handleRegister}
        onBackToLogin={() => setScreen("login")}
      />
    );
  }

  if (screen === "home") {
    return renderStudentView(
      <HomeScreen
        role={role}
        booking={activeBooking}
        onLogout={handleLogout}
        onBookQueue={() => setScreen("book")}
        onViewQueue={() => setScreen("queue")}
        onViewProfile={() => setScreen("profile")}
        onViewHistory={() => setScreen("history")}
      />
    );
  }

  if (screen === "book") {
    return renderStudentView(
      <BookQueue
        bookings={bookings}
        onBack={() => setScreen("home")}
        onConfirm={handleConfirmBooking}
      />
    );
  }

  if (screen === "queue") {
    return renderStudentView(
      <QueueStatus
        booking={activeBooking}
        onBack={() => setScreen("home")}
        onBookAgain={() => setScreen("book")}
        onCancelBooking={() =>
          activeBooking && handleCancelBooking(activeBooking.id)
        }
      />
    );
  }

  if (screen === "history") {
    return renderStudentView(
      <VisitHistory
        bookings={bookings}
        onBack={() => setScreen("home")}
      />
    );
  }

  if (screen === "profile") {
    return renderStudentView(
      <ProfileScreen
        role={role}
        profile={profile}
        onSaveProfile={(updated) => setProfile(updated)}
        onBack={() => setScreen("home")}
        onLogout={handleLogout}
      />
    );
  }

  if (screen === "Staff") {
    return(
      <StaffDashboard
        role={role}
        bookings={bookings}
        onUpdateStatus={handleUpdateStatus}
        onOpenQueue={() => setScreen("staffQueue")}
        onLogout={handleLogout}
      />
    );
  }

  if (screen === "staffQueue") {
    return (
      <StaffQueue
        bookings={bookings}
        onUpdateStatus={handleUpdateStatus}
        onBack={() => setScreen("Staff")}
      />
    );
  }

  return (
    <LoginScreen
      setRole={setRole}
      setScreen={setScreen}
      onForgotPassword={() => setScreen("forgot")}
      onRegister={() => setScreen("register")}
    />
  );
}