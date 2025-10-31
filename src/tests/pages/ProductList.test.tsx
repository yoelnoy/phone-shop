import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import ProductList from "../../pages/ProductList";
import { getProducts } from "../../api/productService";

vi.mock("../../api/productService", () => ({
  __esModule: true,
  getProducts: vi.fn(),
}));

const mockedGetProducts = vi.mocked(getProducts);

const mockedProducts = [
  {
    id: "1",
    brand: "Apple",
    model: "iPhone 15",
    price: "1200",
    imgUrl: "iphone.jpg",
  },
  {
    id: "2",
    brand: "Google",
    model: "Pixel 8",
    price: "900",
    imgUrl: "pixel.jpg",
  },
];

describe("ProductList page", () => {
  const renderWithProviders = () => {
    const queryClient = new QueryClient();
    render(
      <MemoryRouter>
        <QueryClientProvider client={queryClient}>
          <ProductList />
        </QueryClientProvider>
      </MemoryRouter>
    );
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should show a spinner while products are loading", async () => {
    mockedGetProducts.mockReturnValueOnce(new Promise(() => {})); // never resolves
    renderWithProviders();
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  it("should render a list of products once loaded", async () => {
    mockedGetProducts.mockResolvedValueOnce(mockedProducts);
    renderWithProviders();

    await waitFor(() => {
      expect(screen.getByText(/iphone 15/i)).toBeInTheDocument();
      expect(screen.getByText(/pixel 8/i)).toBeInTheDocument();
    });
  });

  it("should filter products based on search input", async () => {
    mockedGetProducts.mockResolvedValueOnce(mockedProducts);
    renderWithProviders();

    await waitFor(() => screen.getByText(/iphone 15/i));

    const searchInput = screen.getByPlaceholderText(/search/i);
    await userEvent.type(searchInput, "pixel");

    expect(screen.queryByText(/iphone 15/i)).not.toBeInTheDocument();
    expect(screen.getByText(/pixel 8/i)).toBeInTheDocument();
  });
});
