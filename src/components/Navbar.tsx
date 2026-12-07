import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FlaskConical, Menu, X, ShoppingCart, LogOut } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
  const { user, signOut } = useAuth();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const links = [
    { to: '/', label: 'Home' },
    { to: '/services', label: 'Services' },
  ];

  async function handleSignOut() {
    await signOut();
    navigate('/');
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#183630]/15 bg-[#FFFFFF]/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 text-[#183630]">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#183630] text-white">
            <FlaskConical className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold tracking-tight">LabLink</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm font-medium text-[#183630]/70 transition-colors hover:text-[#183630]"
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/cart"
            className="relative flex items-center gap-1.5 text-sm font-medium text-[#183630]/70 transition-colors hover:text-[#183630]"
          >
            <ShoppingCart className="h-4 w-4" />
            Cart
            {count > 0 && (
              <span className="absolute -right-3 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E5C690] px-1 text-[10px] font-bold text-[#183630]">
                {count}
              </span>
            )}
          </Link>
          {user ? (
            <button
              onClick={handleSignOut}
              className="flex items-center gap-1.5 rounded-lg border border-[#183630]/25 px-3 py-1.5 text-sm font-medium text-[#183630] transition-colors hover:border-[#183630] hover:text-[#183630]"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="text-sm font-medium text-[#183630]/70 transition-colors hover:text-[#183630]"
              >
                Sign in
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-[#183630] px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-[#183630]/90"
              >
                Register
              </Link>
            </div>
          )}
        </nav>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X className="h-6 w-6 text-[#183630]" /> : <Menu className="h-6 w-6 text-[#183630]" />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-[#183630]/15 bg-[#FFFFFF] px-4 py-3 md:hidden">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#183630] hover:bg-[#E3DAC9]"
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/cart"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#183630] hover:bg-[#E3DAC9]"
          >
            <ShoppingCart className="h-4 w-4" /> Cart ({count})
          </Link>
          {user ? (
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-[#183630] hover:bg-[#E3DAC9]"
            >
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#183630] hover:bg-[#E3DAC9]"
              >
                Sign in
              </Link>
              <Link
                to="/register"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-[#183630] px-3 py-2 text-center text-sm font-semibold text-white"
              >
                Register
              </Link>
            </>
          )}
        </nav>
      )}
    </header>
  );
}
