import { Link } from "react-router";

function NotFoundPage() {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 text-center">
      <h1 className="display-1 fw-bold text-danger">404</h1>
      <h2 className="mb-4">Página no encontrada</h2>
      <p className="mb-4 text-secondary">
        Lo sentimos, la página que estás buscando no existe.
      </p>
      <Link to="/" className="btn btn-primary btn-lg shadow-sm">
        Volver al inicio
      </Link>
    </div>
  );
}

export default NotFoundPage;
