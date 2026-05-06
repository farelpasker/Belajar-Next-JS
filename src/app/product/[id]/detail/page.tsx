"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  getProductById,
  listStockHistory,
} from "../../../../../features/product.api";
import Link from "next/link";
import { table } from "console";

type Product = {
  id: string;
  name: string;
  description: string;
  price: number | string;
  stock: number;
  category_id: string;
  category?: {
    id: string;
    name: string;
  };
};

type StockHistory = {
  id: string;
  type: "stock in" | "stock out";
  product_id: string;
  user_id: string;
  product_name: string;
  quantity: number;
  note: string;
  created_at: string;
};

export default function ProductDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [stockHistory, setStockHistory] = useState<StockHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  async function fetchProduct() {
    try {
      setLoading(true);
      const res = await getProductById(id);
      const resStockHistory = await listStockHistory(id, currentPage, perPage);
      setProduct(res.data);
      setStockHistory(resStockHistory.data);
      setTotalPages(Math.ceil(resStockHistory.total / perPage));
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    (async () => {
      await fetchProduct();
    })();
  }, [id, currentPage, perPage]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">{product.name}</h1>
      <p className="mb-2">
        <strong>Description:</strong> {product.description}
      </p>
      <p className="mb-2">
        <strong>Price:</strong> Rp
        {Number(product.price.toLocaleString("id-ID"))}
      </p>
      <p className="mb-2">
        <strong>Stock:</strong> {product.stock}
      </p>
      <p className="mb-2">
        <strong>Category:</strong> {product.category?.name ?? "N/A"}
      </p>
      <Link
        href="/product"
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Back to Products
      </Link>

      <table className="w-full border-collapse border border-gray-300 mt-6">
        <thead className="bg-gray-200">
          <tr className="text-left text-black">
            <th className="border border-gray-300 px-4 py-2">Type</th>
            <th className="border border-gray-300 px-4 py-2">Staff</th>
            <th className="border border-gray-300 px-4 py-2">Quantity</th>
            <th className="border border-gray-300 px-4 py-2">Note</th>
            <th className="border border-gray-300 px-4 py-2">Date</th>
          </tr>
        </thead>
        <tbody className="text-black">
          {stockHistory?.map((history) => (
            <tr
              key={`${history.id}-${history.type}-${history.user_id}`}
              className="hover:bg-gray-50"
            >
              <td className="border border-gray-300 px-4 py-2 text-white">
                {history.type}
              </td>
              <td className="border border-gray-300 px-4 py-2 text-white">
                {history.user_id}
              </td>
              <td className="border border-gray-300 px-4 py-2 text-white">
                {history.quantity}
              </td>
              <td className="border border-gray-300 px-4 py-2 text-white">
                {history.note}
              </td>
              <td className="border border-gray-300 px-4 py-2 text-white">
                {new Date(history.created_at).toLocaleString("id-ID", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination Controls */}
      <div className="mt-6 flex justify-between items-center">
        <div className="text-sm text-gray-600">
          Page {currentPage} of {totalPages} | Total items:{" "}
          {totalPages > 0
            ? (totalPages - 1) * perPage + stockHistory.length
            : 0}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <button
            onClick={() =>
              setCurrentPage(Math.min(totalPages, currentPage + 1))
            }
            disabled={currentPage >= totalPages}
            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
