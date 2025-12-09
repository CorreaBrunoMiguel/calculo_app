import { Outlet, Link } from "react-router-dom";

export default function Layout() {
  return (
    <div className="layout">
      <header className="layout__header">
        <Link to="/" className="layout__brand">
          <strong>StudyCalc</strong>
        </Link>
        <span className="layout__tagline">Guidorizzi + notas + trilha</span>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}
