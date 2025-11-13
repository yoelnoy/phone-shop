import { Box, Stack } from "@mui/material";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Spinner from "../components/Spinner";
import ErrorComponent from "../components/ErrorComponent";
import { useGetProductDetail } from "../hooks/useGetProductDetail";
import BackButton from "../components/BackButton";
import { useAddToCart } from "../hooks/useAddToCart";
import ProductDescription from "../components/ProductDescription";
import ProductActions from "../components/ProductActions";
import { HEADER_HEIGHT } from "../utils/constants";

const ProductDetail = () => {
  const { id } = useParams();
  const decodedId = decodeURIComponent(id || "");
  const { data: product, isLoading, error } = useGetProductDetail(decodedId);

  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedStorage, setSelectedStorage] = useState(0);
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const { mutate: addToCart, isPending, isSuccess } = useAddToCart();

  const handleAddToCart = () => {
    if (!product) return;

    addToCart({
      id: product.id,
      colorCode: selectedColor,
      storageCode: selectedStorage,
    });
  };
  useEffect(() => {
    if (isSuccess) {
      setOpenSnackbar(true);
      setSelectedColor(0);
      setSelectedStorage(0);
    }
  }, [isSuccess]);

  return (
    <>
      {isLoading ? (
        <Spinner />
      ) : error ? (
        <ErrorComponent />
      ) : (
        <Box sx={{ pt: `${HEADER_HEIGHT}px`, mt: 4 }}>
          <BackButton />
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "flex-start",
              width: "100%",
              gap: 10,
              flexWrap: "wrap",
            }}
          >
            <Box
              component="img"
              src={product?.imgUrl}
              alt={product?.model}
              sx={{
                width: { xs: "80%", sm: "60%", md: "40%" },
                maxWidth: 300,
                objectFit: "contain",
                borderRadius: 2,
                boxShadow: 1,
              }}
            />

            <Stack gap={2}>
              <ProductDescription product={product!} />

              <ProductActions
                product={product!}
                selectedColor={selectedColor}
                selectedStorage={selectedStorage}
                isPending={isPending}
                isSuccess={isSuccess}
                openSnackbar={openSnackbar}
                setSelectedColor={setSelectedColor}
                setSelectedStorage={setSelectedStorage}
                setOpenSnackbar={setOpenSnackbar}
                handleAddToCart={handleAddToCart}
              />
            </Stack>
          </Box>
        </Box>
      )}
    </>
  );
};

export default ProductDetail;
