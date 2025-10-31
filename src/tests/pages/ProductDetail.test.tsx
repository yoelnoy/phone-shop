import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import ProductDetail from "../../pages/ProductDetail";
import { getProductDetail, addToCart } from "../../api/productService";
import type { ProductDetail as ProductDetailType } from "../../types/product";

vi.mock("../../api/productService", () => ({
  __esModule: true,
  getProductDetail: vi.fn(),
  addToCart: vi.fn(),
}));

const mockedGetProductDetail = vi.mocked(getProductDetail);
const mockedAddToCart = vi.mocked(addToCart);

const mockedProduct: ProductDetailType = {
  id: "123",
  brand: "Apple",
  model: "iPhone 15",
  price: "1200",
  imgUrl: "iphone.jpg",
  cpu: "A16 Bionic",
  ram: "8GB",
  os: "iOS 17",
  displayResolution: "2556x1179",
  battery: "3279 mAh",
  primaryCamera: "48MP",
  secondaryCmera: "12MP",
  dimentions: "146.7 x 71.5 x 7.8 mm",
  weight: "171g",
  options: {
    colors: [
      { code: 0, name: "Black" },
      { code: 1, name: "Silver" },
    ],
    storages: [
      { code: 0, name: "128GB" },
      { code: 1, name: "256GB" },
    ],
  },
};

const mockAddToCartResponse = {
  count: 1,
  productId: "123",
};

const renderWithProviders = (id = "123") => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  render(
    <MemoryRouter initialEntries={[`/product/${id}`]}>
      <QueryClientProvider client={queryClient}>
        <Routes>
          <Route path="/product/:id" element={<ProductDetail />} />
        </Routes>
      </QueryClientProvider>
    </MemoryRouter>
  );
};

describe("ProductDetail page", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should show a spinner while loading", async () => {
    mockedGetProductDetail.mockReturnValueOnce(new Promise(() => {})); // never resolves
    renderWithProviders();
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  it("should render product details after loading", async () => {
    mockedGetProductDetail.mockResolvedValueOnce(mockedProduct);
    renderWithProviders();

    await waitFor(() => {
      expect(screen.getByText(/iphone 15/i)).toBeInTheDocument();
      expect(screen.getByText(/apple/i)).toBeInTheDocument();
    });

    const img = screen.getByAltText(/iphone 15/i);
    expect(img).toHaveAttribute("src", "iphone.jpg");
  });

  it("should call addToCart when the user adds the product", async () => {
    mockedGetProductDetail.mockResolvedValueOnce(mockedProduct);
    mockedAddToCart.mockResolvedValueOnce(mockAddToCartResponse);

    renderWithProviders();

    await waitFor(() => screen.getByText(/iphone 15/i));

    const selects = screen.getAllByRole("combobox");
    const colorSelect = selects[0];
    const storageSelect = selects[1];

    await userEvent.click(colorSelect);
    await userEvent.keyboard("[ArrowDown]");
    await userEvent.keyboard("[Enter]");

    await userEvent.click(storageSelect);
    await userEvent.keyboard("[ArrowDown]");
    await userEvent.keyboard("[Enter]");

    const addButton = screen.getByRole("button", { name: /add to cart/i });
    await userEvent.click(addButton);

    await waitFor(() => {
      expect(mockedAddToCart).toHaveBeenCalledWith(
        expect.objectContaining({
          id: "123",
          colorCode: 1,
          storageCode: 1,
        }),
        expect.anything()
      );
    });

    const result = await mockedAddToCart.mock.results[0].value;
    expect(result).toEqual(expect.objectContaining({ count: 1 }));
  });

  it("should render ErrorComponent when fetching product details fails", async () => {
    mockedGetProductDetail.mockRejectedValueOnce(new Error("Failed to fetch"));

    renderWithProviders();

    expect(screen.getByRole("progressbar")).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.queryByRole("progressbar")).not.toBeInTheDocument();
      expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
    });
  });
});
