"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { createCategory } from "../../../../features/categories.api";

export default function CreateCategoryPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string[] }>({});

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setName(e.target.value);
    setErrors({});
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    try {
      await createCategory(name);
      router.push("/categories");
    } catch (error: any) {
      console.error("Failed to create category:", error);
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
      } else if (error.response?.data?.message) {
        setErrors({ general: [error.response.data.message] });
      } else {
        setErrors({ general: ["An error occurred. Please try again."] });
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Create Category</h1>
      {errors.general && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {errors.general[0]}
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Category Name</label>
          <input
            type="text"
            value={name}
            onChange={handleChange}
            className={`border rounded py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer w-full ${
              errors.name ? "border-red-500" : ""
            }`}
            placeholder="Enter category name"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name[0]}</p>
          )}
        </div>
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {loading ? "Creating..." : "Create Category"}
        </button>
      </form>
      <Link
        href="/categories"
        className="text-blue-500 hover:text-blue-700 mt-4 inline-block"
      >
        Back to Categories
      </Link>
    </div>
  );
}
