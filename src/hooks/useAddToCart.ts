import { useMutation } from "@tanstack/react-query";
import { addToCart } from "../api/productService";
import type { AddToCartPayload, AddToCartResponse } from "../types/product";

export const useAddToCart = () =>
  useMutation<AddToCartResponse, Error, AddToCartPayload>({
    mutationFn: addToCart,
  });
