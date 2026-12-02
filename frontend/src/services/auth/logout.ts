const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://aura-shop-1.onrender.com/api";

export async function logout() {
    try {
        const response = await fetch(`${API_URL}/auth/logout`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
        });
   
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'Hesabdan çıxış xəta baş verdi');
        }
    } catch (error) {
        console.log(error);
    }
}