import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import ProductCard from "./ProductCard";
import CartPage from "./CartPage";
import Toast from "./Toast";
import ProductDetails from "./ProductDetails";
import { Routes, Route, useNavigate } from "react-router-dom";

// Convert USD → INR
const convertToINR = (usd) => Math.round(Number(usd) * 83);

// Format number into Indian Rupees
const formatPrice = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(value);

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = useNavigate();

  // Load cart from localStorage once
  useEffect(() => {
    const stored = localStorage.getItem("shopmart_cart");
    if (stored) setCart(JSON.parse(stored));
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem("shopmart_cart", JSON.stringify(cart));
  }, [cart]);

  // Fetch products
  useEffect(() => {
    let mounted = true;
    async function fetchProducts() {
      try {
        setLoading(true);
        const res = await fetch("https://dummyjson.com/products?limit=100");
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();
        if (mounted && data.products) {
          const normalized = data.products.map((p) => {
            const priceINR = convertToINR(p.price);
            return {
              ...p,
              price: priceINR,
              priceFormatted: formatPrice(priceINR),
              image: p.images?.[0] || p.thumbnail || "/placeholder.png",
            };
          });
          setProducts(normalized);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    fetchProducts();
    return () => (mounted = false);
  }, []);

  // Add product to cart
  function handleAddToCart(product) {
    const exists = cart.find((p) => p.id === product.id);
    if (exists) {
      setToast("Product already in cart");
      setTimeout(() => setToast(""), 2000);
      return;
    }
    setCart((prev) => [...prev, { ...product, quantity: 1 }]);
    setToast("Added to cart");
    setTimeout(() => setToast(""), 2000);
  }

  // Remove product from cart
  function handleRemoveFromCart(id) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  // Update quantity
  function updateQuantity(id, delta) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  // Checkout
  function handleCheckout() {
    if (cart.length === 0) {
      setToast("Your cart is empty!");
      setTimeout(() => setToast(""), 2000);
      return;
    }
    setToast("🎉 Purchase successful!");
    setCart([]);
    setTimeout(() => setToast(""), 2000);
    navigate("/");
  }

  // Totals
  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const discount = subtotal * 0.1;
  const finalTotal = subtotal - discount;

  // Filter search results
  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Products Page Component
  function ProductsView() {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <header className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">Products</h2>
            <p className="text-gray-600">Browse and add products to your cart.</p>
          </div>
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-3 py-2 border rounded-md w-full md:w-72"
          />
        </header>

        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : error ? (
          <p className="text-red-600">Error: {error}</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                onRemoveFromCart={handleRemoveFromCart}
                isInCart={!!cart.find((p) => p.id === product.id)}
              />
            ))}
          </div>
        )}
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        cartCount={cart.reduce((acc, i) => acc + i.quantity, 0)}
      />
      <Toast message={toast} onClose={() => setToast("")} />

      <Routes>
        <Route path="/" element={<ProductsView />} />
        <Route
          path="/cart"
          element={
            <CartPage
              cartItems={cart}
              onRemove={handleRemoveFromCart}
              updateQuantity={updateQuantity}
              subtotal={subtotal}
              discount={discount}
              finalTotal={finalTotal}
              formatPrice={formatPrice}
              onCheckout={handleCheckout}
            />
          }
        />
        <Route
          path="/product/:id"
          element={
            <ProductDetails
              products={products}
              cart={cart}
              onAddToCart={handleAddToCart}
              onRemoveFromCart={handleRemoveFromCart}
            />
          }
        />
      </Routes>
    </div>
  );
}
