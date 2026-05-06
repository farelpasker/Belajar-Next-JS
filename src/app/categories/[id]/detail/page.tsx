"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getCategoryById } from "../../../../../features/categories.api";
import Link from "next/link";

type Category = {
  id: string;
  name: string;
  products_count: number;
  products?: {
    id: string;
    name: string;
  }[];
};

export default function CategoryDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);

  async function fetchCategory() {
    try {
      setLoading(true);
      const data = await getCategoryById(id);
      setCategory(data.data ?? null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCategory();
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <h1 className="text-2xl font-bold mb-6">Category Detail</h1>
        <p>Loading...</p>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <h1 className="text-2xl font-bold mb-6">Category Detail</h1>
        <p>Category not found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 border rounded shadow">
      <h1 className="text-2xl font-bold mb-4">{category.name}</h1>
      <p className="mb-4">Total Products: {category.products_count}</p>
      {category.products && category.products.length > 0 ? (
        <div>
          <h2 className="text-xl font-semibold mb-4">Products:</h2>
          <ul className="list-disc pl-5 space-y-2">
            {category.products.map((product) => (
              <li
                key={product.id}
                className="flex items-center justify-between"
              >
                <span>{product.name}</span>
                <Link
                  href={`/product/${product.id}/detail`}
                  className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 text-sm"
                >
                  View
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p>No products found.</p>
      )}
      <Link
        href="/categories"
        className="border p-4 rounded shadow mt-4 inline-block bg-blue-500 text-white hover:bg-blue-600 mb-4"
      >
        Back to Categories
      </Link>
    </div>
  );
}
