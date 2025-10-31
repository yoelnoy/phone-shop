import { Stack, Typography, Box, useTheme } from "@mui/material";
import { useGetProducts } from "../hooks/useGetProducts";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import Spinner from "../components/Spinner";
import ErrorComponent from "../components/ErrorComponent";
import { useState } from "react";

const ProductList = () => {
  const theme = useTheme();
  const { data, isLoading, error } = useGetProducts();

  const [searchTerm, setSearchTerm] = useState<string>("");

  const filteredProducts = data
    ? data.filter((p) => {
        const term = searchTerm.toLowerCase();
        return (
          p.brand.toLowerCase().includes(term) ||
          p.model.toLowerCase().includes(term)
        );
      })
    : [];

  return (
    <>
      {isLoading ? (
        <Spinner />
      ) : error ? (
        <ErrorComponent />
      ) : (
        <>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "stretch", sm: "center" }}
            spacing={2}
            sx={{
              position: "sticky",
              top: 0,
              pb: 1,
              width: "100%",
              zIndex: 1,
              backgroundColor: theme.palette.background.default,
            }}
          >
            <Typography variant="h5" fontWeight={600}>
              Products
            </Typography>
            <Box width={{ xs: "100%", sm: 250, md: 300 }}>
              <SearchBar onSearch={setSearchTerm} />
            </Box>
          </Stack>

          <Box
            display="flex"
            flexWrap="wrap"
            justifyContent="space-between"
            sx={{
              px: 0.5,
              mt: 8,
              gap: 2,
            }}
          >
            {filteredProducts?.length > 0 ? (
              <>
                {filteredProducts?.map((product) => (
                  <Box
                    key={product.id}
                    flexBasis={{
                      xs: "100%",
                      sm: "48%",
                      md: "23%",
                    }}
                    flexGrow={1}
                  >
                    <ProductCard product={product} />
                  </Box>
                ))}
              </>
            ) : (
              <Typography>No matching products found</Typography>
            )}
          </Box>
        </>
      )}
    </>
  );
};

export default ProductList;
