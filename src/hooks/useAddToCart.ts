import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addToCart } from "../api/productService";

export const useAddToCart = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addToCart,
    onSuccess: (data) => {
      queryClient.setQueryData(["cartCount"], data.count);
    },
  });
};
