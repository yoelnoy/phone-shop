import { vi } from "vitest";
import type { Mocked } from "vitest";
import apiClient from "../../api/apiClient";
import {
  getProducts,
  getProductDetail,
  addToCart,
} from "../../api/productService";

// mock apiClient
vi.mock("../../api/apiClient", () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
  },
}));

const mockedApiClient = apiClient as Mocked<typeof apiClient>;

describe("product API", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("should fetch the list of products", async () => {
    const mockData = [{ id: "1", model: "Allegro", brand: "Acer" }];
    mockedApiClient.get.mockResolvedValueOnce({ data: mockData });

    const result = await getProducts();

    expect(mockedApiClient.get).toHaveBeenCalledWith("/product");
    expect(result).toEqual(mockData);
  });

  it("should fetch product detail by id", async () => {
    const mockDetail = { id: "2", model: "Allegro", brand: "Acer" };
    mockedApiClient.get.mockResolvedValueOnce({ data: mockDetail });

    const result = await getProductDetail("2");

    expect(mockedApiClient.get).toHaveBeenCalledWith("/product/2");
    expect(result).toEqual(mockDetail);
  });

  it("should add a product to the cart and return the response", async () => {
    const payload = { id: "3", colorCode: 1000, storageCode: 2000 };
    const mockResponse = { count: 1 };

    mockedApiClient.post.mockResolvedValueOnce({ data: mockResponse });

    const result = await addToCart(payload);

    expect(mockedApiClient.post).toHaveBeenCalledWith("/cart", payload);
    expect(result).toEqual(mockResponse);
  });
});
