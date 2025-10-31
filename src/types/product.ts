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
    colors: { code: string; name: string }[];
    storages: { code: string; name: string }[];
  };
}

export type AddToCartPayload = {
  id: string;
  colorCode: string;
  storageCode: string;
};

export type AddToCartResponse = {
  count: number;
};
