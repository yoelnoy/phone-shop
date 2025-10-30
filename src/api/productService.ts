import type {
  AddToCartPayload,
  AddToCartResponse,
  Product,
  ProductDetail,
} from "../types/product";
import apiClient from "./apiClient";

export const getProducts = async (): Promise<Product[]> => {
  const { data } = await apiClient.get("/product");
  return data;
};

export const getProductDetail = async (id: string): Promise<ProductDetail> => {
  const { data } = await apiClient.get(`/product/${id}`);
  return data;
};

export const addToCart = async (
  payload: AddToCartPayload
): Promise<AddToCartResponse> => {
  const { data } = await apiClient.post("/cart", payload);
  return data;
};
