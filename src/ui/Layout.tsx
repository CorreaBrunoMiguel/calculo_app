import { Outlet, Link } from "react-router-dom";
import { COPY } from "../copy";

export default function Layout() {
  return (
    <div className="layout">
      <header className="layout__header">
        <Link to="/" className="layout__brand">
          <strong>{COPY.app.name}</strong>
        </Link>
        <span className="layout__tagline">{COPY.app.tagline}</span>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}
