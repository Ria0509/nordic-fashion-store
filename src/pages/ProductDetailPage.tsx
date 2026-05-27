import { useParams } from "react-router-dom";
import { useProductDetail } from "../features/products/useProductDetail";
import { useCartStore } from "../store/cartStore";

const ProductDetailPage = () => {
  const { id } = useParams();
  const { data, isLoading, isError } = useProductDetail(id || "");

  const addToCart = useCartStore((state) => state.addToCart);

  if (isLoading) return <p className="p-10">Loading...</p>;
  if (isError || !data) return <p className="p-10">Product not found</p>;

  return (
    <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 p-10 md:grid-cols-2">
      
      <img
        src={data.thumbnail}
        className="w-full rounded-2xl object-cover"
      />

      <div>
        <h1 className="text-3xl font-bold">{data.title}</h1>

        <p className="mt-2 text-slate-500">
          {data.category}
        </p>

        <p className="mt-6 text-lg">
          {data.description}
        </p>

        <p className="mt-6 text-2xl font-bold">
          ${data.price}
        </p>

        <button
          onClick={() => addToCart(data)}
          className="mt-6 rounded-xl bg-slate-900 px-6 py-3 text-white hover:bg-slate-700"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetailPage;