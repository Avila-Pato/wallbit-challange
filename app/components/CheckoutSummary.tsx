"use client";
import Image from "next/image";
import { Product } from "../types/type";

interface CheckoutSummaryProps {
  cart: Product[];
  onBack: () => void;
  onRemove: (product: Product) => void;
}

export default function CheckoutSummary({ cart, onBack, onRemove }: CheckoutSummaryProps) {

  const grouped = cart.reduce<{ product: Product; quantity: number }[]>((acc, product) => {

    const existing = acc.find((item) => item.product.id === product.id);
    if (existing) {
      existing.quantity++;
    } else {
      acc.push({ product, quantity: 1 });
    }
    return acc;
  }, []);

  const total = cart.reduce((sum, p) => sum + p.price, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-200">
              <span className="text-white font-bold text-lg">✓</span>
            </div>
            <h1 className="text-xl font-bold text-slate-800">Resumen de compra</h1>
          </div>
          <span className="text-sm text-slate-400 bg-white px-3 py-1 rounded-full border border-slate-200">
            {cart.length} items
          </span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        {grouped.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <span className="text-4xl mb-3 block">🛒</span>
            <p className="text-slate-500 font-medium mb-6">No hay productos en el carrito</p>
            <button
              onClick={onBack}
              className="px-6 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all shadow-lg shadow-indigo-200 active:scale-95"
            >
              Volver a la tienda
            </button>
          </div>
        ) : (
          <>
            <div className="space-y-4 mb-8">
              {grouped.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-4"
                >
                  <div className="w-20 h-20 bg-slate-50 rounded-xl p-2 flex items-center justify-center flex-shrink-0">
                    <Image
                      src={product.image}
                      alt={product.title}
                      width={64}
                      height={64}
                      className="object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-slate-800 truncate">
                      {product.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">#{product.id}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-sm font-bold text-indigo-600">
                        ${product.price.toFixed(2)}
                      </span>
                      <span className="text-xs text-slate-300">×</span>
                      <button onClick={() => onRemove(product)} className="p-1 ml-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">✕</button>
                      <span className="text-sm font-semibold text-slate-600">{quantity}</span>
                      <span className="text-xs text-slate-400 ml-auto">
                        Subtotal: ${(product.price * quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-slate-500">Subtotal</span>
                <span className="font-semibold text-slate-800">${total.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between mb-3 text-sm">
                <span className="text-slate-500">Envío</span>
                <span className="text-emerald-600 font-medium">Gratis</span>
              </div>
              <div className="border-t border-slate-200 pt-3 flex items-center justify-between">
                <span className="text-lg font-bold text-slate-800">Total</span>
                <span className="text-lg font-bold text-indigo-600">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={onBack}
              className="mt-6 w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all shadow-lg shadow-indigo-200 active:scale-95"
            >
              Volver a la tienda
            </button>
          </>
        )}
      </main>
    </div>
  );
}

