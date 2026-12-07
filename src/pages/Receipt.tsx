import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Download, Loader2, AlertCircle, FlaskConical } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Order } from '@/lib/types';

export default function Receipt() {
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!orderId) return;
    (async () => {
      const { data, error: err } = await supabase
        .from('orders')
        .select('*, order_items(*)')
        .eq('id', orderId)
        .maybeSingle();
      if (err || !data) {
        setError('Receipt not found.');
      } else {
        setOrder(data as Order);
      }
      setLoading(false);
    })();
  }, [orderId]);

  if (loading) {
    return (
      <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[#E3DAC9]">
        <Loader2 className="h-8 w-8 animate-spin text-[#183630]" />
      </main>
    );
  }

  if (error || !order) {
    return (
      <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[#E3DAC9] px-4">
        <div className="max-w-md rounded-2xl border border-[#E5C690] bg-[#FFFFFF] p-8 text-center shadow-sm">
          <AlertCircle className="mx-auto h-10 w-10 text-[#183630]" />
          <h1 className="mt-4 text-xl font-bold text-[#183630]">{error ?? 'Receipt not found'}</h1>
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

  const date = new Date(order.created_at).toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <main className="bg-[#E3DAC9] py-12">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <div className="rounded-2xl border border-[#183630]/15 bg-[#FFFFFF] shadow-sm">
          {/* Header */}
          <div className="rounded-t-2xl bg-[#183630] px-8 py-6 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FlaskConical className="h-6 w-6" />
                <span className="text-lg font-bold">LabLink</span>
              </div>
              <div className="text-right text-sm">
                <p className="font-semibold">Receipt</p>
                <p className="text-[#E3DAC9]">{order.receipt_number}</p>
              </div>
            </div>
          </div>

          <div className="px-8 py-6">
            <div className="flex items-center gap-3 rounded-xl bg-[#E3DAC9] px-4 py-3">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#183630]" />
              <p className="text-sm font-medium text-[#183630]">
                Payment confirmed — your order has been placed.
              </p>
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-[#183630]/60">Date</dt>
                <dd className="mt-0.5 font-medium text-[#183630]">{date}</dd>
              </div>
              <div className="text-right">
                <dt className="text-[#183630]/60">Status</dt>
                <dd className="mt-0.5 font-medium text-[#183630]">Paid</dd>
              </div>
            </dl>

            <table className="mt-6 w-full text-sm">
              <thead>
                <tr className="border-b border-[#183630]/15 text-left text-xs uppercase tracking-wide text-[#183630]/60">
                  <th className="pb-2 font-medium">Service</th>
                  <th className="pb-2 text-center font-medium">Qty</th>
                  <th className="pb-2 text-right font-medium">Unit</th>
                  <th className="pb-2 text-right font-medium">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3DAC9]">
                {order.order_items.map((item) => (
                  <tr key={item.id}>
                    <td className="py-3 font-medium text-[#183630]">{item.service_name}</td>
                    <td className="py-3 text-center text-[#183630]/70">{item.quantity}</td>
                    <td className="py-3 text-right text-[#183630]/70">
                      ${Number(item.unit_price).toFixed(2)}
                    </td>
                    <td className="py-3 text-right font-semibold text-[#183630]">
                      ${(Number(item.unit_price) * item.quantity).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-[#183630]/15">
                  <td colSpan={3} className="py-4 text-right font-semibold text-[#183630]">
                    Total Paid
                  </td>
                  <td className="py-4 text-right text-lg font-bold text-[#183630]">
                    ${Number(order.total).toFixed(2)}
                  </td>
                </tr>
              </tfoot>
            </table>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-lg bg-[#183630] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#183630]/90"
              >
                <Download className="h-4 w-4" /> Print / Save Receipt
              </button>
              <Link
                to="/services"
                className="inline-flex items-center rounded-lg border border-[#183630]/25 px-5 py-2.5 text-sm font-semibold text-[#183630] transition-colors hover:border-[#183630] hover:text-[#183630]"
              >
                Continue Browsing
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
