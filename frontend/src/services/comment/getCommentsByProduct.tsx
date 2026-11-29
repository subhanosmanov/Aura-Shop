const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://aura-shop-1.onrender.com/api";

export async function GetCommentsByProduct(id: string) {
    try {
        const response = await fetch(`${API_URL}/products/${id}/comments`,{
            cache: 'no-store'
        });
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'Catgerry gönderme zamanı xəta baş verdi');
        }
        return data.comments;
    } catch (error) {
        console.log(error);
    }
};