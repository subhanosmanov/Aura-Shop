import Dashboard from "@/components/dashboard/dashboard";
import FilterCard from "@/components/filterCard/filterCard";
import ProductCategorySections from "@/components/productCategorySections/productCategory/productCategorySections";

export default function Home() {

  return (
    <div className="p-5">
      <FilterCard />
      <Dashboard />
      <main>
        <ProductCategorySections />
      </main>
    </div>
  );
}
