export type Product = {
  id: string;
  brand: string;
  model: string;
  price: string | number;
  imgUrl: string;
};

export interface ProductDetail extends Product {
  cpu: string;
  ram: string;
  os: string;
  displayResolution: string;
  battery: string;
  primaryCamera: string;
  secondaryCmera: string;
  dimentions: string;
  weight: string;
  options: {
    colors: { code: number; name: string }[];
    storages: { code: number; name: string }[];
  };
}

export type AddToCartPayload = {
  id: string;
  colorCode: number;
  storageCode: number;
};

export type AddToCartResponse = {
  count: number;
};
