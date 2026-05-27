import { ProductCard } from "../components/ProductCard";
import { useProducts } from "../features/products/useProducts";

const HomePage = () => {
  const { data, isLoading, isError } = useProducts();

  if (isLoading) {
    return <p className="p-10">Loading products...</p>;
  }

  if (isError) {
    return <p className="p-10">Something went wrong.</p>;
  }

  return (
    <div className="p-10">
      <h1 className="mb-8 text-4xl font-bold">
        Nordic Fashion Store
      </h1>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-4">
        {data?.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
  );
};

export default HomePage;