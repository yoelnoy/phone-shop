import {
  Alert,
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Snackbar,
  Stack,
  Typography,
} from "@mui/material";
import type { ProductDetail } from "../types/product";
import { useEffect } from "react";

type ProductDescriptionProps = {
  product: ProductDetail;
  selectedColor: number;
  selectedStorage: number;
  isPending: boolean;
  isSuccess: boolean;
  openSnackbar: boolean;
  setSelectedColor: (value: number) => void;
  setSelectedStorage: (value: number) => void;
  setOpenSnackbar: (value: boolean) => void;
  handleAddToCart: (payload: {
    id: string;
    colorCode: number;
    storageCode: number;
  }) => void;
};
function ProductActions({
  product,
  selectedColor,
  selectedStorage,
  isPending,
  openSnackbar,
  setSelectedColor,
  setSelectedStorage,
  handleAddToCart,
  setOpenSnackbar,
}: ProductDescriptionProps) {
  useEffect(() => {
    if (product.options.colors.length === 1 && !selectedColor) {
      setSelectedColor(product.options.colors[0].code);
    }
    if (product.options.storages.length === 1 && !selectedStorage) {
      setSelectedStorage(product.options.storages[0].code);
    }
  }, [
    product,
    selectedColor,
    selectedStorage,
    setSelectedColor,
    setSelectedStorage,
  ]);

  return (
    <Box>
      <Typography variant="subtitle1" fontWeight={600} mb={1}>
        Choose options:
      </Typography>

      <Stack spacing={2} maxWidth={250}>
        <FormControl fullWidth>
          <InputLabel>Color</InputLabel>
          <Select
            value={selectedColor}
            label="Color"
            onChange={(e) => setSelectedColor(e.target.value)}
          >
            {product?.options.colors.map((color) => (
              <MenuItem key={color.code} value={color.code}>
                {color.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl fullWidth>
          <InputLabel>Storage</InputLabel>
          <Select
            value={selectedStorage}
            label="Storage"
            onChange={(e) => setSelectedStorage(e.target.value)}
          >
            {product?.options.storages.map((storage) => (
              <MenuItem key={storage.code} value={storage.code}>
                {storage.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Button
          variant="contained"
          size="large"
          disabled={!selectedColor || !selectedStorage || isPending}
          onClick={() =>
            handleAddToCart({
              id: product.id,
              colorCode: selectedColor,
              storageCode: selectedStorage,
            })
          }
        >
          {isPending ? "Adding..." : "Add to cart"}
        </Button>

        <Snackbar
          open={openSnackbar}
          autoHideDuration={3000}
          onClose={() => setOpenSnackbar(false)}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            onClose={() => setOpenSnackbar(false)}
            severity="success"
            variant="filled"
            sx={{ width: "100%" }}
          >
            Product added to cart!
          </Alert>
        </Snackbar>
      </Stack>
    </Box>
  );
}

export default ProductActions;
