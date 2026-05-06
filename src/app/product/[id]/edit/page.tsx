"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  getProductById,
  updateProduct,
} from "../../../../../features/product.api";
import { getCategories } from "../../../../../features/categories.api";
import Link from "next/link";

type payloadProduct = {
  name: string;
  description: string;
  price: number;
  stock: number;
  category_id: string;
};

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();

  const id = params.id as string;

  const [form, setForm] = useState<payloadProduct>({
    name: "",
    description: "",
    price: 0,
    stock: 0,
    category_id: "",
  });

  const [categories, setCategories] = useState<{ id: string; name: string }[]>(
    [],
  );
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function fetchData() {
    try {
      const productRes = await getProductById(id);
      const categoriesRes = await getCategories();

      const productData = productRes.data;
      const categoriesData = categoriesRes?.data?.data ?? [];

      setForm({
        name: productData.name ?? "",
        description: productData.description ?? "",
        price: productData.price ?? 0,
        stock: productData.stock ?? 0,
        category_id: productData.category_id ?? "",
      });

      setCategories(categoriesData);
    } catch (error) {
      alert("Gagal mengambil data produk. Silakan coba lagi.");
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      setSaving(true);
      await updateProduct(id, {
        name: form.name,
        description: form.description,
        price: Number(form.price),
        stock: Number(form.stock),
        category_id: form.category_id,
      });
      router.push("/product");
    } catch (error: unknown) {
      const errorMessage =
        (error as any)?.response?.data?.message ||
        (error as any)?.message ||
        "Update product failed. Please try again.";
      alert(errorMessage);
      console.log(error);
    } finally {
      setSaving(false);
    }
  }

  useEffect(() => {
    (async () => {
      await fetchData();
    })();
  }, [id]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Edit Product</h1>
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md max-w-md"
      >
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Price</label>
          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Stock</label>
          <input
            type="number"
            name="stock"
            value={form.stock}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Category</label>
          <select
            name="category_id"
            value={form.category_id}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded"
          >
            <option value="">Select a category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center justify-between">
          <button
            type="submit"
            disabled={saving}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            {saving ? "Saving..." : "Save Product"}
          </button>
          <Link
            href="/product"
            className="text-blue-500 hover:text-blue-700 border border-blue-500 hover:border-blue-700 rounded py-2 px-4 ml-4"
          >
            Back to Products
          </Link>
        </div>
      </form>
    </div>
  );
}
