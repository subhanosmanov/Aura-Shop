"use server"

import { cookies } from "next/headers";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://aura-shop-1.onrender.com/api";

export async function logout() {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    try {
        const response = await fetch(`${API_URL}/auth/logout`, {
            method: 'POST',
            credentials: "include",
            headers: {
                Authorization: `Bearer ${token}`,
                Cookie: `token=${token}`,
            },
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'Hesabdan çıxış xəta baş verdi');
        }
        cookieStore.delete("token");
        return data;
    } catch (error) {
        console.log(error);
    }
}