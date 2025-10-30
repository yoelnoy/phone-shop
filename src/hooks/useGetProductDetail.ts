import { useQuery } from "@tanstack/react-query";
import { getProductDetail } from "../api/productService";
import { STALE_TIME } from "./useGetProducts";

export const useGetProductDetail = (id: string) =>
  useQuery({
    queryKey: ["product", id],
    queryFn: () => getProductDetail(id),
    enabled: !!id,
    staleTime: STALE_TIME,
  });
