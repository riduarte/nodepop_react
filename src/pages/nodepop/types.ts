export interface Advert {
  id: number;
  createdAt: string;
  name: string;
  sale: boolean;
  price: number;
  tags: [];
  photo: string;
}

export interface NewAdvert {
  name: string;
  price: number;
  photo: File | string | null;
  tags: string[];
  sale: boolean;
}
