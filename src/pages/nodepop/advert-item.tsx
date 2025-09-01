import type { Advert } from "./types";
import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";
import placeholder from "../../assets/placeholder.jpg";

interface AdvertProps {
  advert: Advert;
}

const AdvertItem = ({ advert }: AdvertProps) => {
  const { createdAt, name, sale, price, tags, photo } = advert;
  return (
    <div className="card shadow-sm" style={{ width: "18rem" }}>
<img
  src={photo || placeholder}
  className="card-img-top"
  alt={name}
/>
      <div className="card-body">
        <h5 className="card-title fw-bold">{name}</h5>
        <p>
          <span
            className={`badge ${sale ? "bg-success" : "bg-warning text-dark"}`}
          >
            {sale ? "Venta" : "Compra"}
          </span>
        </p>
        <p className="fs-5 fw-semibold mb-1">${price}</p>
        <p className="mb-2">
          {tags && tags.length > 0 ? (
            tags.map((tag, i) => (
              <span key={i} className="badge bg-info me-1">
                {tag}
              </span>
            ))
          ) : (
            <span className="text-muted">Sin tags</span>
          )}
        </p>
        <p className="text-muted small">
          Publicado
          {formatDistanceToNow(new Date(createdAt), {
            addSuffix: true,
            locale: es,
          })}
        </p>

        <button className="btn btn-primary w-100">Ver mas</button>
      </div>
    </div>
  );
};
export default AdvertItem;
