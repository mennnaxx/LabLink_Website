import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import {
  FlaskConical,
  Wrench,
  GraduationCap,
  Gauge,
  CalendarCheck,
  ShieldCheck,
  ReceiptText,
  ArrowRight,
} from 'lucide-react';

const features = [
  {
    icon: CalendarCheck,
    title: 'Easy Booking',
    text: 'Reserve lab sessions and equipment in a few clicks with real-time availability.',
  },
  {
    icon: Wrench,
    title: 'Maintenance Requests',
    text: 'Report faulty devices and schedule certified maintenance visits.',
  },
  {
    icon: GraduationCap,
    title: 'Training Sessions',
    text: 'Book safety and equipment training with experienced instructors.',
  },
  {
    icon: Gauge,
    title: 'Calibration Services',
    text: 'Keep your instruments accurate with certified calibration checks.',
  },
];

const highlights = [
  { icon: ShieldCheck, title: 'Certified Technicians', text: 'All maintenance performed by qualified staff.' },
  { icon: ReceiptText, title: 'Instant Receipts', text: 'Every checkout generates a printable receipt.' },
  { icon: FlaskConical, title: '14+ Services', text: 'Bookings, maintenance, training, and calibration.' },
];

export default function Home() {
  const { user } = useAuth();

  return (
    <main className="bg-[#E3DAC9]">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E5C690] bg-[#E3DAC9] px-3 py-1 text-xs font-semibold text-[#183630]">
              <FlaskConical className="h-3.5 w-3.5" />
              College Lab Management Platform
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-[#183630] sm:text-5xl">
              Book, maintain, and manage every lab in your college
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[#183630]/70">
              LabLink gives students and staff one place to reserve lab sessions, request
              equipment maintenance, and pay for services with instant receipts.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-lg bg-[#183630] px-6 py-3 font-semibold text-white transition-all hover:bg-[#183630]/90 hover:shadow-lg hover:shadow-[#183630]/20"
              >
                Browse Services <ArrowRight className="h-4 w-4" />
              </Link>
              {!user && (
                <Link
                  to="/register"
                  className="inline-flex items-center rounded-lg border border-[#183630]/25 bg-white px-6 py-3 font-semibold text-[#183630] transition-colors hover:border-[#183630] hover:text-[#183630]"
                >
                  Create Account
                </Link>
              )}
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute -right-24 top-1/2 hidden h-96 w-96 -translate-y-1/2 rounded-full bg-[#E5C690]/50 blur-3xl lg:block" />
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <h2 className="text-center text-2xl font-bold text-[#183630] sm:text-3xl">
          Everything your labs need
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-[#183630]/15 bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#E5C690] hover:shadow-lg hover:shadow-[#183630]/5"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E5C690]/45 text-[#183630] transition-colors group-hover:bg-[#183630] group-hover:text-white">
                <f.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-semibold text-[#183630]">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#183630]/70">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Highlights */}
      <section className="border-t border-[#183630]/15 bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 sm:grid-cols-3">
          {highlights.map((h) => (
            <div key={h.title} className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E5C690] text-[#183630]">
                <h.icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-semibold text-[#183630]">{h.title}</h3>
                <p className="mt-1 text-sm text-[#183630]/70">{h.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
        <h2 className="text-2xl font-bold text-[#183630] sm:text-3xl">
          Ready to streamline your lab work?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-[#183630]/70">
          {user
            ? 'Your lab services are ready whenever you are. Browse the catalog and keep your work moving.'
            : 'Create a free account, add services to your cart, and check out with an instant receipt.'}
        </p>
        <Link
          to="/services"
          className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#183630] px-8 py-3 font-semibold text-white transition-all hover:bg-[#183630]/90 hover:shadow-lg hover:shadow-[#183630]/20"
        >
          {user ? 'Browse Services' : 'Get Started'} <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </main>
  );
}
