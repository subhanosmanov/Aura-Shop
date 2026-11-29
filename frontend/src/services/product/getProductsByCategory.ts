const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://aura-shop-1.onrender.com/api";

export async function getProductsByCategory(categoryId: string) {
    try {
        const res: any = await fetch(`${API_URL}/products/category/${categoryId}`, {
            next: {
                tags: ['products'] // Bu sorğuya 'products' etiketi yapışdırırıq
            }
        });
        const data: any = await res.json();

        if (!res.ok) {
            throw new Error(data.message || 'Product alma zamanı xəta baş verdi');
        }
        return data;
    } catch (error) {
        console.log(error);
    }
};