import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingCart, Trash2, Loader2, LogIn } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function Cart() {
  const { items, count, subtotal, loading, updateQuantity, removeItem } = useCart();

  if (loading) {
    return (
      <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[#E3DAC9]">
        <Loader2 className="h-8 w-8 animate-spin text-[#183630]" />
      </main>
    );
  }

  return (
    <main className="bg-[#E3DAC9] py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h1 className="text-3xl font-bold text-[#183630]">Your Cart</h1>

        {items.length === 0 ? (
          <div className="mt-10 flex flex-col items-center rounded-2xl border border-dashed border-[#183630]/25 bg-[#FFFFFF] px-6 py-16 text-center">
            <ShoppingCart className="h-12 w-12 text-[#183630]/30" />
            <h2 className="mt-4 text-lg font-semibold text-[#183630]">Your cart is empty</h2>
            <p className="mt-1 text-sm text-[#183630]/70">
              Browse our lab services and add what you need.
            </p>
            <Link
              to="/services"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#183630] px-6 py-2.5 font-semibold text-white transition-colors hover:bg-[#183630]/90"
            >
              Browse Services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {items.map((item) => {
              const svc = Array.isArray(item.services) ? item.services[0] : item.services;
              if (!svc) return null;
              return (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 rounded-2xl border border-[#183630]/15 bg-[#FFFFFF] p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex-1">
                    <span className="text-xs font-semibold capitalize text-[#183630]">
                      {svc.category}
                    </span>
                    <h3 className="mt-0.5 font-semibold text-[#183630]">{svc.name}</h3>
                    <p className="mt-0.5 text-sm text-[#183630]/60">
                      ${Number(svc.price).toFixed(2)} {svc.unit}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center rounded-lg border border-[#183630]/25">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 text-[#183630]/70 transition-colors hover:text-[#183630]"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-10 text-center text-sm font-semibold text-[#183630]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 text-[#183630]/70 transition-colors hover:text-[#183630]"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="w-20 text-right font-bold text-[#183630]">
                      ${(Number(svc.price) * item.quantity).toFixed(2)}
                    </p>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-2 text-[#183630]/45 transition-colors hover:text-[#183630]"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}

            <div className="rounded-2xl border border-[#183630]/15 bg-[#FFFFFF] p-6">
              <div className="flex items-center justify-between text-sm text-[#183630]/70">
                <span>Items</span>
                <span>{count}</span>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-[#E3DAC9] pt-3">
                <span className="font-semibold text-[#183630]">Subtotal</span>
                <span className="text-xl font-bold text-[#183630]">${subtotal.toFixed(2)}</span>
              </div>
              <Link
                to="/checkout"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#183630] py-3 font-semibold text-white transition-colors hover:bg-[#183630]/90"
              >
                Proceed to Checkout <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
