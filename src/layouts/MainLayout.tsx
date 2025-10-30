import type { ReactNode } from "react";
import Header from "../components/Header";
import { Box, Container } from "@mui/material";

type MainLayoutProps = {
  children: ReactNode;
};

const MainLayout = ({ children }: MainLayoutProps) => (
  <Box display="flex" flexDirection="column" minHeight="100vh">
    <Header />

    <Box sx={{ flex: 1, py: 4 }}>
      <Container
        maxWidth={false}
        sx={{ px: { xs: 2, sm: 4, md: 6 }, width: "100%" }}
      >
        {children}
      </Container>
    </Box>
  </Box>
);

export default MainLayout;
