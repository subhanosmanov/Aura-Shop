"use server";

import { cookies } from "next/headers";

const API_URL =
    process.env.NEXT_PUBLIC_API_URL || "https://aura-shop-1.onrender.com/api";

export async function logout() {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    try {
        if (token) {
            await fetch(`${API_URL}/auth/logout`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                    Cookie: `token=${token}`,
                },
                cache: "no-store",
            });
        }
    } catch (error) {
        console.log("Logout fetch xətası:", error);
    } finally {
        // Backend cavabından asılı olmayaraq cookie-ni mütləq sıfırla
        cookieStore.set("token", "", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 0,
        });
    }

    return { success: true };
}