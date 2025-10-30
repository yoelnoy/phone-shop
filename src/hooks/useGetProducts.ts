import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../api/productService";

export const STALE_TIME = 1000 * 60 * 60;

export const useGetProducts = () =>
  useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
    staleTime: STALE_TIME,
  });
