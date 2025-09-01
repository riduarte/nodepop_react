import { Link, NavLink } from "react-router";
import { AuthButton } from "../../pages/nodepop/auth/auth-button";
import NodepopLogo from "../icon/nodepop-logo";

function Header() {
  return (
    <header className="d-flex align-items-center justify-content-between p-3 border-bottom">
      <div className="d-flex align-items-center">
        <NodepopLogo width={50} height={50} />
        <h1
          className="mx-3 fw-bold"
          style={{ fontFamily: "'Baloo 2', cursive", fontSize: "2rem" }}
        >
          Nodepop Store
        </h1>
      </div>

      <div className="d-flex align-items-center gap-4">
        <div className="d-flex align-items-center gap-3">
          <Link to="/" className="text-center text-decoration-none text-dark">
            <i className="bi bi-house-door-fill fs-3"></i>
            <div style={{ fontSize: "0.8rem" }}>Home</div>
          </Link>

          <NavLink
            to="/adverts/new"
            className={({ isActive }) =>
              `text-center text-decoration-none ${isActive ? "text-primary" : "text-dark"}`
            }
          >
            <i className="bi bi-plus-circle fs-3"></i>
            <div style={{ fontSize: "0.8rem" }}>Crear</div>
          </NavLink>

          <NavLink
            end
            to="/adverts"
            className={({ isActive }) =>
              `text-center text-decoration-none ${isActive ? "text-primary" : "text-dark"}`
            }
          >
            <i className="bi bi-card-list fs-3"></i>
            <div style={{ fontSize: "0.8rem" }}>Anuncios</div>
          </NavLink>
        </div>

        <AuthButton />
      </div>
    </header>
  );
}

export default Header;
