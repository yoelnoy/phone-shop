import { Box, Stack, Typography } from "@mui/material";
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

      <Stack spacing={0.5}>
        <Typography>
          <strong>CPU:</strong> {product.cpu}
        </Typography>
        <Typography>
          <strong>RAM:</strong> {product.ram}
        </Typography>
        <Typography>
          <strong>OS:</strong> {product.os}
        </Typography>
        <Typography>
          <strong>Resolution:</strong> {product.displayResolution}
        </Typography>
        <Typography>
          <strong>Battery:</strong> {product.battery}
        </Typography>
        <Typography>
          <strong>Cameras:</strong> {product.primaryCamera}
        </Typography>
        <Typography>
          <strong>Dimensions:</strong> {product.dimentions}
        </Typography>
        <Typography>
          <strong>Weight:</strong> {product.weight}
        </Typography>
      </Stack>
    </Box>
  );
};

export default ProductDescription;
