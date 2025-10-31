import {
  AppBar,
  Badge,
  Breadcrumbs,
  Toolbar,
  Typography,
  Link as MuiLink,
} from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import { useCartCount } from "../hooks/useCartCount";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

const Header = () => {
  const { count } = useCartCount();
  const location = useLocation();

  const isProductDetailPage = location.pathname.startsWith("/product/");

  return (
    <AppBar
      position="static"
      color="default"
      elevation={1}
      sx={{ mb: 1, height: 64 }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{
            textDecoration: "none",
            color: "inherit",
            cursor: "pointer",
            "&:hover": { opacity: 0.8 },
          }}
        >
          Phone Shop
        </Typography>

        {isProductDetailPage && (
          <Breadcrumbs
            aria-label="breadcrumb"
            sx={{ mt: 1, fontSize: "0.875rem" }}
          >
            <MuiLink component={Link} to="/" underline="hover" color="inherit">
              Home
            </MuiLink>
            <Typography color="text.primary">Product Details</Typography>
          </Breadcrumbs>
        )}

        <Badge badgeContent={count} color="primary">
          <ShoppingCartIcon />
        </Badge>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
