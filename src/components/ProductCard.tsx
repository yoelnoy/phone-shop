import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import type { Product } from "../types/product";

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  const navigate = useNavigate();

  const handleClick = () => {
    const encodedProductId = encodeURIComponent(product.id);
    navigate(`/product/${encodedProductId}`);
  };

  return (
    <Card sx={{ minWidth: 250 }}>
      <CardActionArea onClick={handleClick}>
        <CardMedia
          component="img"
          height="200"
          image={product.imgUrl}
          alt={`${product.brand} ${product.model}`}
          sx={{ objectFit: "contain", p: 2 }}
        />
        <CardContent>
          <Typography variant="subtitle1" fontWeight={600}>
            {product.brand}
          </Typography>
          <Box
            display={"flex"}
            justifyContent="space-between"
            alignContent={"center"}
          >
            <Typography variant="body2" color="text.secondary">
              {product.model}
            </Typography>
            <Typography variant="subtitle2">{product.price}€</Typography>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default ProductCard;
