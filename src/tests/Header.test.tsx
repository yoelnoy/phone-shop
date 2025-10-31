import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router-dom";
import Header from "../components/Header";

describe("Header", () => {
  it("should render the title 'Phone Shop' in the header", () => {
    const queryClient = new QueryClient();

    render(
      <MemoryRouter>
        <QueryClientProvider client={queryClient}>
          <Header />
        </QueryClientProvider>
      </MemoryRouter>
    );

    const title = screen.getByText(/phone shop/i);
    expect(title).toBeInTheDocument();
  });
});
