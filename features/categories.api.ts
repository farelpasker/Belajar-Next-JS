import { api } from "../lib/api";

export async function getCategories() {
    const res = await api.get("/categories");
    return res.data;
}

export async function createCategory(name: string) {
    const res = await api.post("/categories", { name });
    return res.data;
}

export async function updateCategory(id: string, name: string) {
    const res = await api.put(`/categories/${id}`, { name });
    return res.data;
}

export async function deleteCategory(id: string) {
    const res = await api.delete(`/categories/${id}`);
    return res.data;
}

export async function getCategoryById(id: string) {
    const res = await api.get(`/categories/${id}`);
    return res.data;
}