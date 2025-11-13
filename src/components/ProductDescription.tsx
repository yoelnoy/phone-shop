import { Box, Stack, Typography } from "@mui/material";
import { productFieldMap } from "../utils/constants";
import type { ProductDetail } from "../types/product";

type ProductDescriptionProps = {
  product: ProductDetail;
};

const ProductDescription = ({ product }: ProductDescriptionProps) => {
  return (
    <Box>
      <Typography variant="h5" fontWeight={600} gutterBottom>
        {product.brand} {product.model}
      </Typography>

      <Typography variant="h6" color="primary" gutterBottom>
        {product.price ? `${product.price} €` : "Price not available"}
      </Typography>

      <Stack spacing={1} mt={1}>
        {(Object.keys(productFieldMap) as (keyof typeof productFieldMap)[]).map(
          (key) => {
            const value = product[key];
            if (!value) return null;

            return (
              <Box
                key={key}
                sx={{ display: "flex", borderBottom: "1px solid #f7f7f7" }}
              >
                <Typography sx={{ fontWeight: 600, minWidth: "10rem" }}>
                  {productFieldMap[key]}:
                </Typography>
                <Typography>{value}</Typography>
              </Box>
            );
          }
        )}
      </Stack>
    </Box>
  );
};

export default ProductDescription;
