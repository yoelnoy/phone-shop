import type { ReactNode } from "react";
import Header from "../components/Header";
import { Container, Box } from "@mui/material";

type MainLayoutProps = {
  children: ReactNode;
};
const MainLayout = ({ children }: MainLayoutProps) => (
  <Box display="flex" flexDirection="column" minHeight="100vh">
    <Header />
    <Container sx={{ flex: 1, py: 4 }}>{children}</Container>
  </Box>
);

export default MainLayout;
