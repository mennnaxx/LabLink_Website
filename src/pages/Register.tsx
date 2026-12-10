import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FlaskConical, Loader2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function Register() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    const { error: err } = await signUp(email, password, fullName);
    setLoading(false);
    if (err) {
      setError(err);
      return;
    }
    navigate('/services');
  }

  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[#E3DAC9] px-4 py-12">
      <div className="w-full max-w-md">
        <div className="rounded-2xl border border-[#183630]/15 bg-[#FFFFFF] p-8 shadow-sm">
          <div className="flex items-center justify-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#183630] text-white">
              <FlaskConical className="h-5 w-5" />
            </span>
            <h1 className="text-xl font-bold text-[#183630]">Create your account</h1>
          </div>
          <p className="mt-2 text-center text-sm text-[#183630]/70">
            Join LabLink to book and manage college labs
          </p>

          {error && (
            <div className="mt-4 rounded-lg border border-[#E5C690] bg-[#E5C690]/35 px-4 py-3 text-sm text-[#183630]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-[#183630]">
                Full name
              </label>
              <input
                id="fullName"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#183630]/25 px-3 py-2.5 text-sm text-[#183630] outline-none transition-colors focus:border-[#183630] focus:ring-2 focus:ring-[#183630]/20"
                placeholder="Ahmed Mohammed"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#183630]">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#183630]/25 px-3 py-2.5 text-sm text-[#183630] outline-none transition-colors focus:border-[#183630] focus:ring-2 focus:ring-[#183630]/20"
                placeholder="you@college.edu"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-[#183630]">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#183630]/25 px-3 py-2.5 text-sm text-[#183630] outline-none transition-colors focus:border-[#183630] focus:ring-2 focus:ring-[#183630]/20"
                placeholder="At least 6 characters"
              />
            </div>
            <div>
              <label htmlFor="confirm" className="block text-sm font-medium text-[#183630]">
                Confirm password
              </label>
              <input
                id="confirm"
                type="password"
                required
                minLength={6}
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#183630]/25 px-3 py-2.5 text-sm text-[#183630] outline-none transition-colors focus:border-[#183630] focus:ring-2 focus:ring-[#183630]/20"
                placeholder="Repeat password"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#183630] py-2.5 font-semibold text-white transition-colors hover:bg-[#183630]/90 disabled:opacity-60"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              Create Account
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#183630]/70">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-[#183630] hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
