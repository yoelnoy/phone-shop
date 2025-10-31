import { AppBar, Toolbar, Typography } from "@mui/material";
import { Link } from "react-router-dom";

const Header = () => (
  <AppBar
    position="static"
    color="default"
    elevation={1}
    sx={{ mb: 1, height: 64 }}
  >
    <Toolbar>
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
    </Toolbar>
  </AppBar>
);

export default Header;
