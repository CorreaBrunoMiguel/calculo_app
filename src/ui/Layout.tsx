import { Outlet, Link } from "react-router-dom";

export default function Layout() {
  return (
    <div style={{ maxWidth: 980, margin: "0 auto", padding: 24 }}>
      <header style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <Link to="/" style={{ textDecoration: "none" }}>
          <strong>StudyCalc</strong>
        </Link>
        <span style={{ opacity: 0.6 }}>Guidorizzi + notas + trilha</span>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}
