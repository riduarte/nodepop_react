import { useEffect, useState } from "react";
import { getLatestAdverts } from "./service";
import type { Advert } from "./types";
import AdvertItem from "./advert-item";
import Page from "../../components/layout.ts/page";
import { Link, useNavigate } from "react-router";
import { Button } from "../../components/button";

const EmptyList = () => {
  const navigate = useNavigate();
  return (
    <div className="d-flex flex-column align-items-center justify-content-center vh-100 text-center">
      <p className="fs-4 mb-3">¡Agrega tu primer producto!</p>
      <Button $variant="primary" onClick={() => navigate("/adverts/new")}>
        Agregar producto
      </Button>
    </div>
  );
};
function AdvertsPage() {
  const [adverts, setAdverts] = useState<Advert[]>([]);
  const [filters, setFilters] = useState({
    sale: "all", // 'all' | 'true' | 'false'
    minPrice: "",
    maxPrice: "",
  });

  useEffect(() => {
    getLatestAdverts().then((adverts) => {
      setAdverts(adverts);
    });
  }, []);

  function handleFilterChange(event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = event.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  }

  // Aplicar filtros
  const filteredAdverts = adverts.filter((advert) => {
    // Filtrar por Compra/Venta
    if (filters.sale !== "all") {
      const saleBool = filters.sale === "true";
      if (advert.sale !== saleBool) return false;
    }

    // Filtrar por precio
    const min = filters.minPrice ? Number(filters.minPrice) : 0;
    const max = filters.maxPrice ? Number(filters.maxPrice) : Infinity;
    if (advert.price < min || advert.price > max) return false;

    return true;
  });

  return (
    <Page title="Encuentra lo que buscas">
      {/* Zona de filtros */}
      <div className="container mb-4">
        <div className="row g-3">
          <div className="col-md-3">
            <label className="form-label">Tipo de anuncio</label>
            <select
              name="sale"
              value={filters.sale}
              onChange={handleFilterChange}
              className="form-select"
            >
              <option value="all">Todos</option>
              <option value="true">Venta</option>
              <option value="false">Compra</option>
            </select>
          </div>

          <div className="col-md-3">
            <label className="form-label">Precio mínimo</label>
            <input
              type="number"
              name="minPrice"
              value={filters.minPrice}
              onChange={handleFilterChange}
              className="form-control"
              placeholder="0"
            />
          </div>

          <div className="col-md-3">
            <label className="form-label">Precio máximo</label>
            <input
              type="number"
              name="maxPrice"
              value={filters.maxPrice}
              onChange={handleFilterChange}
              className="form-control"
              placeholder="1000"
            />
          </div>
        </div>
      </div>

      {/* Listado de anuncios filtrados */}
      <div>
        {filteredAdverts.length ? (
          <div className="container">
            <div className="row">
              {filteredAdverts.map((advert) => (
                <div className="col-md-4 mb-3" key={advert.id}>
                  <Link
                    to={`/adverts/${advert.id}`}
                    className="text-decoration-none"
                  >
                    <AdvertItem advert={advert} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <EmptyList />
        )}
      </div>
    </Page>
  );
}

export default AdvertsPage