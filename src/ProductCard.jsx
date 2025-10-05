import React from "react";
import { Link } from "react-router-dom";

function ProductCard({ product, onAddToCart, onRemoveFromCart, isInCart }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col hover:shadow-lg transition">
      <Link to={`/product/${product.id}`} className="block">
        <div className="h-48 flex items-center justify-center mb-4">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-40 object-contain"
          />
        </div>
        <h2
          className="text-sm font-medium mb-1 line-clamp-2"
          title={product.title}
        >
          {product.title}
        </h2>
      </Link>

      <p className="text-xs text-gray-500 mb-2 line-clamp-3">
        {product.description}
      </p>

      <p className="mt-2 text-gray-700 font-semibold">
        {product.priceFormatted}
      </p>

      <div className="mt-auto">
        {isInCart ? (
          <button
            onClick={() => onRemoveFromCart(product.id)}
            className="w-full px-3 py-2 rounded-md text-sm bg-red-600 hover:bg-red-700 text-white"
          >
            Remove from Cart
          </button>
        ) : (
          <button
            onClick={() => onAddToCart(product)}
            className="w-full px-3 py-2 rounded-md text-sm bg-green-600 hover:bg-green-700 text-white"
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
}

export default ProductCard;
