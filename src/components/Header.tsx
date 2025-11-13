import {
  AppBar,
  Badge,
  Breadcrumbs,
  Toolbar,
  Typography,
  Link as MuiLink,
  Box,
} from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import { useCartCount } from "../hooks/useCartCount";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { HEADER_HEIGHT } from "../utils/constants";

const Header = () => {
  const { count } = useCartCount();
  const location = useLocation();

  const isProductDetailPage = location.pathname.startsWith("/product/");

  return (
    <AppBar
      position="fixed"
      color="default"
      elevation={1}
      sx={{ height: HEADER_HEIGHT }}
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

        <Box
          display="flex"
          alignItems="center"
          justifyContent={"center"}
          gap={4}
        >
          {isProductDetailPage && (
            <Breadcrumbs aria-label="breadcrumb">
              <MuiLink
                component={Link}
                to="/"
                underline="hover"
                color="inherit"
              >
                Home
              </MuiLink>
              <Typography color="text.primary">Product Details</Typography>
            </Breadcrumbs>
          )}

          <Badge badgeContent={count} color="primary">
            <ShoppingCartIcon />
          </Badge>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
