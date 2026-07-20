/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Product } from "./types/type";
import CheckoutSummary from "./components/CheckoutSummary";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [cart, setCart] = useState<Product[]>([]);
  //estados para el formulario para agregar productos
  const [productId, setProductId] = useState<number>(1);
  const [quantity, setQuantity] = useState<number>(1);

// estados para el checkout
  const [showCheckout, setShowCheckout] = useState<boolean>(false);

  const API_URL = "https://fakestoreapi.com"; // hardcodeo la url de la api para que no aparesca en crudo  guardala en un archivo .env
  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        const res = await fetch(`${API_URL}/products`);
        if (!res.ok) throw new Error("Error al obtener productos");
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        setError((error as Error).message);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const handleAddProduct = async () => {
    try {
      const res = await fetch(`https://fakestoreapi.com/products/${productId}`);
      if (!res.ok) throw new Error("Error al obtener producto");
      const data = await res.json();
      for (let i = 0; i < quantity; i++) {
        addProduct(data);
      }
    } catch (error) {
      setError((error as Error).message);
    }
  };

  const addProduct = (product: Product) => {
    setCart((prevCart) => [...prevCart, product]);
  }
  const removeProduct = (product: Product) => {
    //Borre producto en 1 en 1
   setCart((prevCart) => {
      const index = prevCart.findIndex((item) => item.id === product.id);
      if (index === -1) return prevCart;
      return [...prevCart.slice(0, index), ...prevCart.slice(index + 1)];
    });

  };

  const totalPrice = cart.reduce((total, product) => total + product.price, 0);

  if (showCheckout) {
    return <CheckoutSummary cart={cart} onBack={() => setShowCheckout(false)} onRemove={removeProduct} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-200">
              <span className="text-white font-bold text-lg">C</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">Programmer Cart</h1>
              <p className="text-xs text-slate-400">Compra como dev</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-indigo-50 px-4 py-2 rounded-xl">
            <span className="text-lg">🛒</span>
            <span className="text-sm font-semibold text-indigo-700">{cart.length} items</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Add Product Form */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">
            Agregar producto
          </h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-slate-600 mb-1.5">
                ID del producto
              </label>
              <input
                value={productId}
                onChange={(e) => setProductId(parseInt(e.target.value))}
                type="number"
                placeholder="Ej: 1"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all text-slate-800 placeholder-slate-400"
              />
            </div>
            <div className="w-full sm:w-32">
              <label className="block text-sm font-medium text-slate-600 mb-1.5">
                Cantidad
              </label>
              <input
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                type="number"
                min={1}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all text-slate-800"
              />
            </div>
            <div className="self-end">
              <button onClick={handleAddProduct} className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all shadow-lg shadow-indigo-200 active:scale-95">
                + Agregar
              </button>
            </div>
          </div>
        </section>

        {/* Products Grid  ENTRE HEADER Y PRODUCTOS*/}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-slate-800">
              Productos disponibles
            </h2>
            <span className="text-sm text-slate-400 bg-white px-3 py-1 rounded-full border border-slate-200">
              {products.length} productos
            </span>
          </div>
        {/* SKELETON */}
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl border border-slate-200 p-4 animate-pulse"
                >
                  <div className="aspect-square bg-slate-100 rounded-xl mb-4" />
                  <div className="h-4 bg-slate-100 rounded w-3/4 mb-2" />
                  <div className="h-4 bg-slate-100 rounded w-1/2 mb-3" />
                  <div className="h-3 bg-slate-100 rounded w-1/4" />
                </div>
              ))}
            </div>
          )}
        {/* ERROR */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
              <span className="text-3xl mb-2 block">⚠️</span>
              <p className="text-red-700 font-medium">Error: {error}</p>
            </div>
          )}

        {/* PRODUCTS */}
          {!loading && !error && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-indigo-200 transition-all duration-300"
                >
                  <div className="aspect-square bg-white p-6 flex items-center justify-center relative">
                    <div className="absolute top-3 left-3 bg-indigo-50 text-indigo-700 text-xs font-bold px-2.5 py-1 rounded-full">
                      #{product.id}
                    </div>
                    <Image
                      src={product.image}
                      alt={product.title}
                      width={160}
                      height={160}
                      className="object-contain group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 border-t border-slate-100">
                    <h3 className="text-sm font-semibold text-slate-800 line-clamp-2 mb-2 leading-snug">
                      {product.title}
                    </h3>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-lg font-bold text-indigo-600">
                        ${product.price.toFixed(2)}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-slate-400">
                        <span className="text-yellow-400">★</span>
                        {product.rating.rate}
                        <span className="text-slate-300">({product.rating.count})</span>
                      </span>
                    </div>
                    <button
                      onClick={() => addProduct(product)}
                     className="w-full py-2 text-sm font-semibold text-indigo-600 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-colors active:scale-95">
                      Agregar al carrito
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Cart Footer Summary */}
      <footer className="sticky bottom-0 bg-white/90 backdrop-blur-md border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="text-sm text-slate-500">
              <span className="font-semibold text-slate-700">{cart.length}</span> productos
            </div>
            <div className="text-sm text-slate-500">
              Total: {" "}
              <span className="font-semibold text-indigo-600"> {totalPrice.toFixed(2)}</span>
            </div>
          </div>
          <button onClick={() => setShowCheckout(true)} 
          disabled={cart.length === 0} className="px-6 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all shadow-lg shadow-indigo-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed">
            Finalizar compra
          </button>
        </div>
      </footer>
    </div>
  );
}
