"use client";

import { useEffect, useState } from "react";
import {
  deleteProduct,
  getProducts,
  stockIn,
  stockOut,
} from "../../../features/product.api";
import Link from "next/link";

type Product = {
  id: string;
  name: string;
  price: number;
  stock: number;
};

type payLodStockInAdnOut = {
  quantity: number;
  note: string;
};

export default function ProductPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [role] = useState<string | null>(() =>
    typeof window !== "undefined" ? localStorage.getItem("role") : null,
  );
  const [stockModal, setStockModal] = useState<{
    productId: string;
    type: "in" | "out";
  } | null>(null);
  const [stockForm, setStockForm] = useState<payLodStockInAdnOut>({
    quantity: 0,
    note: "",
  });

  const isAdmin = role === "admin";
  const isStaff = role === "staff";

  async function fetchProducts() {
    try {
      const data = await getProducts();
      setProducts(data.data.data ?? []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(productId: string) {
    const confirmDelete = window.confirm("Anda Yakin Hapus Produk Ini?");
    if (!confirmDelete) {
      return;
    }
    try {
      await deleteProduct(productId);
      setProducts((prevProducts) =>
        prevProducts.filter((product) => product.id !== productId),
      );
    } catch (error) {
      console.log(error);
    }
  }

  async function handleStockSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!stockModal) return;

    try {
      if (stockModal.type === "in") {
        await stockIn(stockModal.productId, {
          quantity: Number(stockForm.quantity),
          note: stockForm.note,
        });
      } else {
        await stockOut(stockModal.productId, {
          quantity: Number(stockForm.quantity),
          note: stockForm.note,
        });
      }

      setProducts((prevProducts) => 
        prevProducts.map((product) => {
          if (product.id === stockModal.productId) {
            const updatedStock =
              stockModal.type === "in"
                ? product.stock + Number(stockForm.quantity)
                : product.stock - Number(stockForm.quantity);
            return { ...product, stock: updatedStock };
          }
          return product;
        }));

    } catch (error) {
      console.log(error);
      alert("Gagal melakukan update stock. Silakan coba lagi.");
    } finally {
      setStockModal(null);
      setStockForm({ quantity: 0, note: "" });
    }
  }

  useEffect(() => {
    (async () => {
      await fetchProducts();
    })();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Products</h1>
      <Link
        href="/product/create"
        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 mb-4 inline-block ml-233"
      >
        Add Product
      </Link>

      {products.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No products found</p>
        </div>
      ) : (
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-3 border border-gray-300 text-left text-black">
                Name
              </th>
              <th className="p-3 border border-gray-300 text-left text-black">
                Price
              </th>
              <th className="p-3 border border-gray-300 text-left text-black">
                Stock
              </th>
              <th className="p-3 border border-gray-300 text-left text-black">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="p-3 border border-gray-300">{product.name}</td>
                <td className="p-3 border border-gray-300">
                  Rp{Number(product.price.toLocaleString("id-ID"))}
                </td>
                <td className="p-3 border border-gray-300">{product.stock}</td>
                <td className="p-3 border border-gray-300">
                  <Link
                    href={`/product/${product.id}/edit`}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mr-2"
                  >
                    Edit
                  </Link>
                  <Link
                    href={`/product/${product.id}/detail`}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mr-2"
                  >
                    detail
                  </Link>
                  {isAdmin && (
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 ml-2 hover:cursor-pointer"
                    >
                      Delete
                    </button>
                  )}

                  {isStaff && (
                    <button
                      onClick={() => {
                        setStockModal({ productId: product.id, type: "in" });
                      }}
                      className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mr-2"
                    >
                      Stock In
                    </button>
                  )}
                  {isStaff && (
                    <button
                      onClick={() => {
                        setStockModal({ productId: product.id, type: "out" });
                      }}
                      className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mr-2"
                    >
                      Stock Out
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {stockModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4">
              {stockModal.type === "in" ? "Stock In" : "Stock Out"}
            </h2>
            <form onSubmit={handleStockSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Quantity
                </label>
                <input
                  type="number"
                  value={stockForm.quantity || ""}
                  onChange={(e) =>
                    setStockForm({
                      ...stockForm,
                      quantity: parseInt(e.target.value) || 0,
                    })
                  }
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  min="0"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Note
                </label>
                <textarea
                  value={stockForm.note}
                  onChange={(e) =>
                    setStockForm({ ...stockForm, note: e.target.value })
                  }
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                />
              </div>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStockModal(null)}
                  className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
