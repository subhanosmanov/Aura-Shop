"use server"

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://aura-shop-1.onrender.com/api";

export async function loginUser(userData: { email: string, password: string }) {
    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include',
            body: JSON.stringify(userData),
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'Qeydiyyat zamanı xəta baş verdi');
        }

        // const token = data.token ?? data.data?.token;
        
        // const cookieStore = await cookies();
        // cookieStore.set("token", token, {
        //     httpOnly: true,
        //     secure: process.env.NODE_ENV === "production",
        //     sameSite: "lax", // Eyni domain-də (vercel.app) bütün cihazlarda düzgün işləyir
        //     path: "/",
        //     maxAge: 24 * 60 * 60, // 1 gün (saniyə ilə)
        // });

        return data;
    } catch (error) {
        console.log(error);
    }
}