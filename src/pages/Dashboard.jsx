import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const joined = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "—";

  const initials = user?.username
    ? user.username.slice(0, 2).toUpperCase()
    : "??";

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div className="dashboard-logo">✦ Authify</div>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <div className="avatar" aria-label={`Avatar for ${user?.username}`}>
            {initials}
          </div>
          <button className="btn-secondary" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <section className="dashboard-hero">
        <h1>Hey, {user?.username} 👋</h1>
        <p>You're successfully authenticated. Here's your profile overview.</p>
      </section>

      <div className="info-grid">
        <div className="info-card">
          <p className="info-card-label">Username</p>
          <p className="info-card-value">{user?.username}</p>
        </div>
        <div className="info-card">
          <p className="info-card-label">Email</p>
          <p className="info-card-value">{user?.email}</p>
        </div>
        <div className="info-card">
          <p className="info-card-label">Member since</p>
          <p className="info-card-value">{joined}</p>
        </div>
        <div className="info-card">
          <p className="info-card-label">Status</p>
          <p className="info-card-value">
            <span className="badge">● Active</span>
          </p>
        </div>
      </div>

      <div className="info-card" style={{ padding: "1.5rem" }}>
        <p className="info-card-label" style={{ marginBottom: "0.75rem" }}>
          Session Token (JWT)
        </p>
        <p
          style={{
            fontFamily: "monospace",
            fontSize: "0.78rem",
            color: "var(--text-muted)",
            wordBreak: "break-all",
            lineHeight: 1.6,
          }}
        >
          {localStorage.getItem("token")?.slice(0, 80)}…
        </p>
      </div>
    </div>
  );
}
