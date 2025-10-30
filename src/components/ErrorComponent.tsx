import { Box, Typography } from "@mui/material";

function ErrorComponent() {
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="60vh"
    >
      <Typography color="error" variant="h5">
        Something went wrong
      </Typography>
    </Box>
  );
}

export default ErrorComponent;
