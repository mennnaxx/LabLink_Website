import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Loader2, CreditCard, AlertCircle, LogIn } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';

export default function Checkout() {
  const { user } = useAuth();
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!user) {
    return (
      <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[#E3DAC9] px-4">
        <div className="max-w-md rounded-2xl border border-[#183630]/15 bg-[#FFFFFF] p-8 text-center shadow-sm">
          <LogIn className="mx-auto h-10 w-10 text-[#183630]" />
          <h1 className="mt-4 text-xl font-bold text-[#183630]">Sign in required</h1>
          <p className="mt-2 text-sm text-[#183630]/70">
            Please sign in to complete your checkout and receive a receipt.
          </p>
          <Link
            to="/login"
            className="mt-6 inline-block rounded-lg bg-[#183630] px-6 py-2.5 font-semibold text-white hover:bg-[#183630]/90"
          >
            Sign In
          </Link>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[#E3DAC9] px-4">
        <div className="max-w-md rounded-2xl border border-[#183630]/15 bg-[#FFFFFF] p-8 text-center shadow-sm">
          <h1 className="text-xl font-bold text-[#183630]">Nothing to check out</h1>
          <p className="mt-2 text-sm text-[#183630]/70">Your cart is empty.</p>
          <Link
            to="/services"
            className="mt-6 inline-block rounded-lg bg-[#183630] px-6 py-2.5 font-semibold text-white hover:bg-[#183630]/90"
          >
            Browse Services
          </Link>
        </div>
      </main>
    );
  }

  async function handlePay() {
    setProcessing(true);
    setError(null);

    const receiptNumber = `LL-${Date.now().toString(36).toUpperCase()}-${Math.random()
      .toString(36)
      .slice(2, 6)
      .toUpperCase()}`;

    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({ total: subtotal, receipt_number: receiptNumber })
      .select()
      .maybeSingle();

    if (orderError || !order) {
      setProcessing(false);
      setError(orderError?.message ?? 'Could not create your order. Please try again.');
      return;
    }

    const lineItems = items
      .map((item) => {
        const svc = Array.isArray(item.services) ? item.services[0] : item.services;
        if (!svc) return null;
        return {
          order_id: order.id,
          service_name: svc.name,
          unit_price: Number(svc.price),
          quantity: item.quantity,
        };
      })
      .filter(Boolean);

    const { error: itemsError } = await supabase.from('order_items').insert(lineItems);
    if (itemsError) {
      setProcessing(false);
      setError('Could not save your order items. Please try again.');
      return;
    }

    await clearCart();
    setProcessing(false);
    navigate(`/receipt/${order.id}`);
  }

  return (
    <main className="bg-[#E3DAC9] py-12">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <h1 className="text-3xl font-bold text-[#183630]">Checkout</h1>

        {error && (
          <div className="mt-6 flex items-center gap-2 rounded-lg border border-[#E5C690] bg-[#E5C690]/35 px-4 py-3 text-sm text-[#183630]">
            <AlertCircle className="h-4 w-4 shrink-0" /> {error}
          </div>
        )}

        <div className="mt-8 rounded-2xl border border-[#183630]/15 bg-[#FFFFFF] p-6 shadow-sm">
          <h2 className="font-semibold text-[#183630]">Order Summary</h2>
          <ul className="mt-4 divide-y divide-[#E3DAC9]">
            {items.map((item) => {
              const svc = Array.isArray(item.services) ? item.services[0] : item.services;
              if (!svc) return null;
              return (
                <li key={item.id} className="flex justify-between py-3 text-sm">
                  <span className="text-[#183630]">
                    {svc.name} <span className="text-[#183630]/45">× {item.quantity}</span>
                  </span>
                  <span className="font-medium text-[#183630]">
                    ${(Number(svc.price) * item.quantity).toFixed(2)}
                  </span>
                </li>
              );
            })}
          </ul>
          <div className="mt-2 flex justify-between border-t border-[#183630]/15 pt-4">
            <span className="font-semibold text-[#183630]">Total</span>
            <span className="text-xl font-bold text-[#183630]">${subtotal.toFixed(2)}</span>
          </div>

          <div className="mt-6 rounded-xl bg-[#E3DAC9] p-4">
            <p className="text-sm text-[#183630]/70">
              This is a college billing simulation. No real payment is processed — confirming
              generates your final bill and receipt.
            </p>
          </div>

          <button
            onClick={handlePay}
            disabled={processing}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#183630] py-3 font-semibold text-white transition-colors hover:bg-[#183630]/90 disabled:opacity-60"
          >
            {processing ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <CreditCard className="h-5 w-5" />
            )}
            Confirm & Generate Receipt
          </button>
        </div>
      </div>
    </main>
  );
}
