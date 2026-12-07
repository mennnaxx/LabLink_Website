import { useEffect, useMemo, useState } from 'react';
import { CalendarCheck, Wrench, GraduationCap, Gauge, Plus, Loader2, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useCart } from '@/context/CartContext';
import type { Service } from '@/lib/types';

const categories = [
  { key: 'all', label: 'All Services', icon: null },
  { key: 'booking', label: 'Bookings', icon: CalendarCheck },
  { key: 'maintenance', label: 'Maintenance', icon: Wrench },
  { key: 'training', label: 'Training', icon: GraduationCap },
  { key: 'calibration', label: 'Calibration', icon: Gauge },
] as const;

export default function Services() {
  const { addItem } = useCart();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [active, setActive] = useState<string>('all');
  const [addingId, setAddingId] = useState<string | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const { data, error: err } = await supabase
        .from('services')
        .select('*')
        .order('category')
        .order('name');
      if (err) {
        setError('Could not load services. Please try again.');
      } else {
        setServices((data ?? []) as Service[]);
      }
      setLoading(false);
    })();
  }, []);

  const filtered = useMemo(
    () => (active === 'all' ? services : services.filter((s) => s.category === active)),
    [services, active]
  );

  async function handleAdd(service: Service) {
    setAddingId(service.id);
    const err = await addItem(service);
    setAddingId(null);
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    setAddedId(service.id);
    setTimeout(() => setAddedId(null), 2000);
  }

  return (
    <main className="bg-[#E3DAC9] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#183630]">Lab Services</h1>
          <p className="mt-2 text-[#183630]/70">
            Browse sessions, maintenance, training, and calibration — add what you need to your cart.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {categories.map((c) => {
            const Icon = c.icon;
            const isActive = active === c.key;
            return (
              <button
                key={c.key}
                onClick={() => setActive(c.key)}
                className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#183630] text-white shadow-sm'
                    : 'border border-[#183630]/25 bg-[#FFFFFF] text-[#183630] hover:border-[#183630] hover:text-[#183630]'
                }`}
              >
                {Icon && <Icon className="h-4 w-4" />}
                {c.label}
              </button>
            );
          })}
        </div>

        {error && (
          <div className="mx-auto mt-6 flex max-w-xl items-center gap-2 rounded-lg border border-[#E5C690] bg-[#E5C690]/35 px-4 py-3 text-sm text-[#183630]">
            <AlertCircle className="h-4 w-4 shrink-0" /> {error}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-[#183630]" />
          </div>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((s) => (
              <article
                key={s.id}
                className="flex flex-col rounded-2xl border border-[#183630]/15 bg-[#FFFFFF] p-6 transition-all hover:-translate-y-1 hover:border-[#E5C690] hover:shadow-lg hover:shadow-[#183630]/5"
              >
                <span className="inline-flex w-fit items-center rounded-full bg-[#E5C690]/45 px-3 py-1 text-xs font-semibold capitalize text-[#183630]">
                  {s.category}
                </span>
                <h3 className="mt-3 font-semibold text-[#183630]">{s.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#183630]/70">{s.description}</p>
                <div className="mt-4 flex items-end justify-between border-t border-[#E3DAC9] pt-4">
                  <div>
                    <p className="text-lg font-bold text-[#183630]">${Number(s.price).toFixed(2)}</p>
                    <p className="text-xs text-[#183630]/60">{s.unit}</p>
                  </div>
                  <button
                    onClick={() => handleAdd(s)}
                    disabled={addingId === s.id}
                    className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-white transition-colors disabled:opacity-60 ${
                      addedId === s.id ? 'bg-[#183630]' : 'bg-[#183630] hover:bg-[#183630]/90'
                    }`}
                  >
                    {addingId === s.id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : addedId === s.id ? (
                      'Added!'
                    ) : (
                      <>
                        <Plus className="h-4 w-4" /> Add to Cart
                      </>
                    )}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <p className="mt-16 text-center text-[#183630]/60">No services in this category yet.</p>
        )}
      </div>
    </main>
  );
}
