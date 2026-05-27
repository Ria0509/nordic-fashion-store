import { apiClient } from "../../api/apiClient";
import type { Product } from "../../types/product";

interface ProductsResponse {
  products: Product[];
}

export const getProducts = async (): Promise<Product[]> => {
  const response = await apiClient.get<ProductsResponse>(
    "/products"
  );

  return response.data.products;
};