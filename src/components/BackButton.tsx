import { Box, IconButton, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

function BackButton() {
  return (
    <Box
      component={Link}
      to="/"
      sx={{
        display: "flex",
        alignItems: "center",
        textDecoration: "none",
        color: "inherit",
        mb: 3,
      }}
    >
      <IconButton aria-label="back to products">
        <ArrowBackIcon />
      </IconButton>
      <Typography>Back</Typography>
    </Box>
  );
}

export default BackButton;
