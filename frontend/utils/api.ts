const API_BASE = "http://localhost:8000/api"; // Endpoint del backend Laravel

export interface Product {
  id: number;
  name: string;
  description: string | null;
  price: string | number;
  stock: number;
}

export const fetchProducts = async (): Promise<Product[]> => {
  const res = await fetch(`${API_BASE}/products`);
  if (!res.ok) throw new Error("Failed to fetch products");
  const data = await res.json();
  return data.data || data; // Handle pagination if Laravel returns { data: [...] }
};

export const createProduct = async (product: Partial<Product>): Promise<Product> => {
  const res = await fetch(`${API_BASE}/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify(product),
  });
  if (!res.ok) throw new Error("Error creating product");
  return res.json();
};

export const adjustStock = async (id: number, quantityChange: number): Promise<Product> => {
  const res = await fetch(`${API_BASE}/products/${id}/stock`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify({ quantity_change: quantityChange }),
  });
  
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || "Failed to update stock");
  }
  return res.json();
};

export const updateProduct = async (id: number, product: Partial<Product>): Promise<Product> => {
  const res = await fetch(`${API_BASE}/products/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify(product),
  });
  if (!res.ok) throw new Error("Error updating product");
  return res.json();
};

export const deleteProduct = async (id: number): Promise<void> => {
  const res = await fetch(`${API_BASE}/products/${id}`, {
    method: "DELETE",
    headers: { "Accept": "application/json" }
  });
  if (!res.ok) throw new Error("Error deleting product");
};
