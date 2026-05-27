import type { Product } from "../types/product";
import { useCartStore } from "../store/cartStore";
import { Link } from "react-router-dom";

type Props = {
  product: Product;
};

export const ProductCard = ({ product }: Props) => {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <Link to={`/product/${product.id}`}>
    <div className="group rounded-2xl bg-white p-4 shadow transition hover:shadow-lg">
      
      <div className="overflow-hidden rounded-xl">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-60 w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      <h2 className="mt-4 line-clamp-1 text-lg font-semibold">
        {product.title}
      </h2>

      <div className="mt-3 flex items-center justify-between">
        <p className="text-xl font-bold">
          ${product.price}
        </p>

        <p className="text-sm text-yellow-500">
          ⭐ {product.rating}
        </p>
      </div>

      <button
        onClick={() => addToCart(product)}
        className="mt-4 w-full rounded-xl bg-slate-900 py-2 text-white transition hover:bg-slate-700"
      >
        Add to Cart
      </button>
    </div>
    </Link>
  );
};