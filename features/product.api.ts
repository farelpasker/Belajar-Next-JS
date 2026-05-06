import { api } from "../lib/api";

export async function getProducts() {
  const res = await api.get("/products");
  return res.data;
}

export async function deleteProduct(productId: string) {
  const res = await api.delete(`/products/${productId}`);
  return res.data;
}

export async function createProduct(payload: {
  name: string;
  description: string;
  price: number;
  stock: number;
  category_id: string;
}) {
  const res = await api.post("/products", payload);
  return res.data;
}

export async function getProductById(productId: string) {
  const res = await api.get(`/products/${productId}`);
  return res.data;
}

export async function updateProduct(
  productId: string,
  payload: {
    name: string;
    description: string;
    price: number;
    stock: number;
    category_id: string;
  },
) {
  const res = await api.put(`/products/${productId}`, payload);
  return res.data;
}

export async function stockIn(
  productId: string,
  payload: {
    quantity: number;
    note: string;
  },
) {
  const res = await api.post(`/products/${productId}/stock-in`, payload);
  return res.data;
}

export async function stockOut(
  productId: string,
  payload: {
    quantity: number;
    note: string;
  },
) {
  const res = await api.post(`/products/${productId}/stock-out`, payload);
  return res.data;
}

export async function listStockHistory(
  productId: string,
  page: number = 1,
  per_page: number = 10,
) {
  const res = await api.get(`/stock/${productId}/gabungan`, {
    params: { page, per_page },
  });
  return res.data.data;
}
