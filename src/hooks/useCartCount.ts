import { useQueryClient, useQuery } from "@tanstack/react-query";

const CART_COUNT_KEY = ["cartCount"];

export const useCartCount = () => {
  const queryClient = useQueryClient();

  const { data: count = 0 } = useQuery({
    queryKey: CART_COUNT_KEY,
    queryFn: () => 0,
  });

  const setCartCount = (newCount: number) => {
    queryClient.setQueryData(CART_COUNT_KEY, newCount);
  };

  return { count, setCartCount };
};
