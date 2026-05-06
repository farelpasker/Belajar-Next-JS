import { api } from "../lib/api";

export type loginPayload = {
    email: string;
    password: string;
};

export async function Login(payload: loginPayload) {
    const res = await api.post("login", payload);
    return res.data;
}

export async function me() {
    const res = await api.get("/me");
    return res.data;
}

export async function logout() {
    const res = await api.post("/logout");
    return res.data;
}