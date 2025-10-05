import React from "react";
import { useParams, Link } from "react-router-dom";

function ProductDetails({ products, cart, onAddToCart, onRemoveFromCart }) {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10 text-center">
        <h2 className="text-xl font-semibold text-gray-700">
          Product not found 😕
        </h2>
        <Link to="/" className="text-indigo-600 underline mt-4 inline-block">
          Go back to Products
        </Link>
      </div>
    );
  }

  const isInCart = !!cart.find((item) => item.id === product.id);

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Product Image */}
        <div className="flex justify-center items-center bg-white rounded-lg shadow p-4">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-96 object-contain"
          />
        </div>

        {/* Product Details */}
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
          <p className="text-gray-600 mb-4">{product.description}</p>

          <p className="text-2xl font-semibold text-green-700 mb-6">
            ₹ {product.price.toLocaleString("en-IN")}
          </p>

          {isInCart ? (
            <button
              onClick={() => onRemoveFromCart(product.id)}
              className="px-5 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700"
            >
              Remove from Cart
            </button>
          ) : (
            <button
              onClick={() => onAddToCart(product)}
              className="px-5 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Add to Cart
            </button>
          )}

          <div className="mt-6">
            <Link
              to="/"
              className="inline-block px-4 py-2 text-indigo-600 border border-indigo-600 rounded-md hover:bg-indigo-50"
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
