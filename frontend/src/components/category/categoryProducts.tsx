import { GetCategoryBySlug } from "@/services/category/getCategoryBySlug";
import ProductList from "../productCategorySections/productList/productList";

export default async function CategoryProducts({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const response = await GetCategoryBySlug(slug);
    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Kateqoriya: {response?.category.name}</h1>
            {response?.category && <ProductList category={response?.category} />}
        </div>
    )
};