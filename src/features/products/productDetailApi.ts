import { apiClient } from "../../api/apiClient";
import type { Product } from "../../types/product";

export const getProductById = async (id: string): Promise<Product> => {
  const response = await apiClient.get<Product>(`/products/${id}`);
  return response.data;
};