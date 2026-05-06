"use client";
import { useEffect, useState } from "react";
import { deleteCategory, getCategories } from "../../../features/categories.api";
import Link from "next/link";

type Category = {
  id: string;
  name: string;
};

export default function CategoriesPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [role] = useState<string | null>(() =>
        typeof window !== "undefined" ? localStorage.getItem("role") : null,
    );

    const isAdmin = role === "admin";

    const fetchCategories = async () => {
        try {
            const data = await getCategories();
            setCategories(data.data.data ?? []);
        } catch (error) {
            console.error("Failed to fetch categories:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (categoryId: string) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this category?");
        if (!confirmDelete) {
            return;
        }
        try {
            await deleteCategory(categoryId);
            setCategories((prevCategories) =>
                prevCategories.filter((category) => category.id !== categoryId)
            );
        } catch (error) {
            console.error("Failed to delete category:", error);
        }
    };

    useEffect(() => {
        (async () => {
                await fetchCategories();
            })();
    }, []);

    if(loading) {
        return <div className="flex flex-col items-center justify-center h-full">
            <h1 className="text-2xl font-bold mb-6">Categories</h1>
            <p>Loading...</p>
        </div>;
    }

    return (
      <>
        <h1 className="text-2xl font-bold mb-6">Categories</h1>
        {isAdmin && (
          <Link
            href="/categories/create"
            className="border p-4 rounded shadow mt-4 inline-block bg-blue-500 text-white hover:bg-blue-600 mb-4"
          >
            Add Category
          </Link>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((category) => (
            <div key={category.id} className="border p-4 rounded shadow">
              <h2 className="text-xl font-semibold">{category.name}</h2>
              {isAdmin && (
                <div className="mt-4 flex gap-2">
                  <Link
                    href={`/categories/${category.id}/edit`}
                    className="border p-4 rounded shadow mt-4 inline-block bg-blue-500 text-white hover:bg-blue-600 mb-4"
                  >
                    Edit
                  </Link>
                  <Link
                    href={`/categories/${category.id}/detail`}
                    className="border p-4 rounded shadow mt-4 inline-block bg-blue-500 text-white hover:bg-blue-600 mb-4"
                  >
                    Detail
                  </Link>
                  <button
                    onClick={() => handleDelete(category.id)}
                    className="border p-4 rounded shadow mt-4 inline-block bg-red-500 text-white hover:bg-red-600 mb-4"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </>
    );

}