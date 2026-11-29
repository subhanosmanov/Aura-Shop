"use server"

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://aura-shop-1.onrender.com/api";

export async function GetCategories() {
    try {
        const response = await fetch(`${API_URL}/categories`, {
            next: {
                tags: ['categories'] // SSG kimi super sürətli işləyir, amma yeni kateqoriya əlavə olunanda dərhal yenilənir
            }
        })
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'Catgerry gönderme zamanı xəta baş verdi');
        }
        return data;
    } catch (error) {
        console.log(error);
    }
};