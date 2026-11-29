const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://aura-shop-1.onrender.com/api";

export async function getSearchProduct(query: string) {
    try {
        const response: any = await fetch(`${API_URL}/products/search?query=${query}`);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Product alma zamanı xəta baş verdi');
        }
        return data.products;
    } catch (err) {
        console.log(err);
    }
}