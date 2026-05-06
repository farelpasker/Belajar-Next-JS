"use client";
import { useParams, useRouter } from "next/navigation";
import { getCategoryById, updateCategory } from "../../../../../features/categories.api";
import { useEffect, useState } from "react";

export default function editCategoryPage() {
    const router = useRouter();
    const params = useParams();
    const id = params.id as string;
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [errors, setErrors] = useState<{ [key: string]: string[] }>({});

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        setName(e.target.value);
    }

    async function fetchCategory() {
        try {
            const response = await getCategoryById(id);
            setName(response.data.name ?? "");
        } catch (error) {
            alert("Gagal mengambil data kategori. Please try again.");
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setSaving(true);
        try {
            await updateCategory(id, name);
            router.push("/categories");
        } catch (error) {
            if(error.response?.data?.message) {
                setErrors({ name: [error.response.data.message] });
            } else {
                alert("Gagal memperbarui kategori. Please try again.");
                console.log(error);
            }
        } finally {
            setSaving(false);
        }
    }

    useEffect(() => {
      (async () => {
        await fetchCategory();
      })();
    }, [id]);

    if (loading) {
        return (
          <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow text-center">
            <p>Loading...</p>
          </div>
        );
    }

    return (
      <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">
        <h1 className="text-2xl font-bold mb-4">Edit Category</h1>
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
                disabled={saving}
                className={`border rounded py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.name ? "border-red-500" : ""}`}
            />
            <button
              type="submit"
              disabled={saving}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
              {saving ? "Saving..." : "Save Category"}
            </button>
          </div>
        </form>
      </div>
    );
}