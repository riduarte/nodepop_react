import { useState, type ChangeEvent, type FormEvent, useEffect } from "react";
import FormField from "../components/form-field";
import { createAdverts, getTags } from "./nodepop/service";
import type { NewAdvert } from "./nodepop/types";
import { useNavigate } from "react-router-dom";
import { AxiosError } from "axios";

function NewAdvertsPage() {
  const [advert, setAdvert] = useState({
    name: "",
    price: "",
    photo: null as File | null,
    tags: [] as string[],
    sale: "true",
  });
  const { name, price, tags, sale } = advert;

  const [availableTags, setAvailableTags] = useState<string[]>([]);
  const disabled = !name || !price || tags.length === 0 || !sale;
  const navigate = useNavigate();

  useEffect(() => {
    getTags()
      .then(setAvailableTags)
      .catch((error) => console.error("Error cargando tags", error));
  }, []);

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    const { name, value, files } = event.target as HTMLInputElement;
    if (name === "photo") {
      setAdvert((prev) => ({ ...prev, photo: files?.[0] || null }));
    } else {
      setAdvert((prev) => ({ ...prev, [name]: value }));
    }
  }

  function handleTagChange(event: ChangeEvent<HTMLInputElement>) {
    const { value, checked } = event.target;
    setAdvert((prev) => ({
      ...prev,
      tags: checked
        ? [...prev.tags, value]
        : prev.tags.filter((tag) => tag !== value),
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newAdvert: NewAdvert = {
      name,
      price: Number(price),
      tags,
      sale: sale === "true",
      photo: advert.photo,
    };

    try {
      const createdAdvert = await createAdverts(newAdvert);
      navigate(`/adverts/${createdAdvert.id}`, { replace: true });
    } catch (error) {
      if (error instanceof AxiosError) {
        if (error.status === 401) {
          navigate("/login", { replace: true });
        }
      }
      console.error(error);
    }
  }

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h1 className="text-center mb-4">Nuevo Anuncio</h1>
      <form onSubmit={handleSubmit}>
        <FormField
          label="Nombre del producto"
          type="text"
          name="name"
          value={name}
          onChange={handleChange}
          placeholder="Ej: Bicicleta"
        />

        <FormField
          label="Precio"
          type="number"
          name="price"
          value={price}
          onChange={handleChange}
          placeholder="0"
        />

        <FormField
          label="Foto"
          type="file"
          name="photo"
          onChange={handleChange}
        />

        <div className="mb-3">
          <label className="form-label">Tags</label>
          <div>
            {availableTags.map((tag) => (
              <div key={tag} className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id={tag}
                  value={tag}
                  checked={tags.includes(tag)}
                  onChange={handleTagChange}
                />
                <label className="form-check-label" htmlFor={tag}>
                  {tag}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Tipo de anuncio</label>
          <select
            name="sale"
            value={sale}
            onChange={handleChange}
            className="form-select"
          >
            <option value="true">Venta</option>
            <option value="false">Compra</option>
          </select>
        </div>

        <button
          type="submit"
          className="btn btn-primary shadow-sm px-3 py-2 w-100 mt-3"
          disabled={disabled}
        >
          Crear Anuncio
        </button>
      </form>
    </div>
  );
}

export default NewAdvertsPage;
