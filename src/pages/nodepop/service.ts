import { client } from "../../api/client";
import type { Advert, NewAdvert } from "./types";

const ADVERTS_URL = "/api/v1/adverts";

export const getLatestAdverts = async () => {
  const response = await client.get<Advert[]>(ADVERTS_URL);
  return response.data;
};

export const createAdverts = async (advert: NewAdvert) => {
  const { name, price, sale, tags, photo } = advert;

  const formData = new FormData();
  formData.append("name", name);
  formData.append("price", price.toString());
  formData.append("sale", String(sale));
  tags.forEach((tag) => formData.append("tags", tag));
  if (photo) {
    formData.append("photo", photo);
  }
  const response = await client.post<Advert>(ADVERTS_URL, formData);
  return response.data;
};

export const getAdverts = async (advertsId: string) => {
  const url = `${ADVERTS_URL}/${advertsId}`;
  const response = await client.get<Advert>(url);
  return response.data;
};

export const deleteAdvert = async (advertsId: string) => {
  const url = `${ADVERTS_URL}/${advertsId}`;
  await client.delete(url);
};

export const getTags = async () => {
  const response = await client.get<string[]>(`${ADVERTS_URL}/tags`);
  return response.data;
};
