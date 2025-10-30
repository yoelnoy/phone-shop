import { Box, CircularProgress } from "@mui/material";

function Spinner() {
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="60vh"
    >
      <CircularProgress size={48} thickness={4} />
    </Box>
  );
}

export default Spinner;
