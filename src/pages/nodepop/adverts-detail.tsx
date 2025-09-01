import { useNavigate, useParams } from "react-router";
import Page from "../../components/layout.ts/page";
import { useEffect, useState } from "react";
import { getAdverts, deleteAdvert } from "./service";
import type { Advert } from "./types";
import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";
import { AxiosError } from "axios";
import placeholder from "../../assets/placeholder.jpg";
import { Button } from "../../components/button";


function AdvertPage() {
  const params = useParams();
  const [advert, setAdvert] = useState<Advert | null>(null);
  const [confirming, setConfirming] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!params.advertsId) {
      return;
    }
    getAdverts(params.advertsId)
      .then((advert) => setAdvert(advert))
      .catch((error) => {
        if (error instanceof AxiosError) {
          if (error.status === 404) {
            navigate("/not-found");
          }
        }
      });
  }, [params.advertsId, navigate]);

  async function handleDelete() {
    if (!advert) return;
    try {
      await deleteAdvert(String(advert.id));
      navigate("/adverts");
    } catch (error) {
      console.error("Error al borrar el anuncio:", error);
    }
  }

  return (
    <Page title="Detalle producto">
      {advert && (
        <div className="container mt-4">
          <div className="card shadow">
            <div className="row g-0">
              <div className="col-md-5">
                <img src={advert.photo || placeholder} alt={advert.name} />
              </div>
              <div className="col-md-7">
                <div className="card-body">
                  <h3 className="card-title">{advert.name}</h3>

                  <p className="card-text">
                    <span className="badge bg-secondary">
                      {advert.sale ? "En venta" : "Se busca"}
                    </span>
                  </p>

                  <p className="card-text">
                    <strong>Precio:</strong>{" "}
                    <span className="text-success fw-bold">
                      ${advert.price}
                    </span>
                  </p>

                  <p className="card-text">
                    <strong>Tags:</strong>{" "}
                    {advert.tags && advert.tags.length > 0 ? (
                      advert.tags.map((tag, i) => (
                        <span key={i} className="badge bg-info me-1">
                          {tag}
                        </span>
                      ))
                    ) : (
                      <span className="text-muted">Sin tags</span>
                    )}
                  </p>

                  <p className="card-text">
                    <small className="text-muted">
                      Publicado{" "}
                      {formatDistanceToNow(new Date(advert.createdAt), {
                        addSuffix: true,
                        locale: es,
                      })}
                    </small>
                  </p>
                  {!confirming ? (
                    <Button
                      $variant="danger"
                      onClick={() => setConfirming(true)}
                    >
                      Borrar anuncio
                    </Button>
                  ) : (
                    <div className="d-flex gap-2">
                      <Button $variant="danger" onClick={handleDelete}>
                        Confirmar borrado
                      </Button>
                      <Button
                        $variant="secondary"
                        onClick={() => setConfirming(false)}
                      >
                        Cancelar
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </Page>
  );
}

export default AdvertPage;

