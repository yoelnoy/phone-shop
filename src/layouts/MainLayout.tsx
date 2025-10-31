import type { ReactNode } from "react";
import Header from "../components/Header";
import { Container, Stack } from "@mui/material";

type MainLayoutProps = {
  children: ReactNode;
};

const MainLayout = ({ children }: MainLayoutProps) => (
  <Stack
    sx={{
      height: "100vh",
      overflow: "hidden",
      minWidth: 300,
    }}
  >
    <Header />

    <Container
      maxWidth={false}
      sx={{
        px: { xs: 2, sm: 4, md: 6 },
        mt: 4,
        flexGrow: 1,
        overflow: "auto",
        width: "100%",
      }}
    >
      {children}
    </Container>
  </Stack>
);

export default MainLayout;
