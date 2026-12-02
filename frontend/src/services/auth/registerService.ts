"use server"

import { cookies } from "next/headers";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://aura-shop-1.onrender.com/api";

export async function registerUser(userData: { name: string, email: string, password: string }) {
    try {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Qeydiyyat zamanı xəta baş verdi');
        }
        const token = data.token ?? data.data?.token;
        const cookieStore = await cookies();
        cookieStore.set("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax", // Eyni domain-də (vercel.app) bütün cihazlarda düzgün işləyir
            path: "/",
            maxAge: 24 * 60 * 60, // 1 gün (saniyə ilə)
        });

        return data;
    } catch (error: any) {
        throw new Error(error.message || 'Serverə qoşulmaq mümkün olmadı');
    }
}