import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Login() {
  const { isLoggedIn, login } = useApp();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  if (isLoggedIn) return <Navigate to="/" replace />;

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      login();
      navigate('/');
    }, 600);
  }

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-border px-8 py-10">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="font-serif text-primary text-3xl font-bold mb-1">Kapoor & Co.</div>
            <div className="text-text-muted text-sm">CA Practice Portal — Secure Client Management</div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-text-main mb-1.5">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                defaultValue="ca@rskapoor.in"
                className="w-full px-4 py-2.5 border border-border rounded-xl text-sm text-text-main focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-text-main mb-1.5">
                Password
              </label>
              <input
                id="password"
                type="password"
                defaultValue="demo1234"
                className="w-full px-4 py-2.5 border border-border rounded-xl text-sm text-text-main focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 rounded-xl transition-all duration-150 flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                'Login to Portal'
              )}
            </button>
          </form>

          <p className="text-center text-xs text-text-muted mt-6">
            Demo credentials pre-filled. Click Login to continue.
          </p>
        </div>

        <p className="text-center text-xs text-text-muted mt-4 opacity-60">
          Kapoor & Co. © 2025 · Confidential Client Portal
        </p>
      </div>
    </div>
  );
}
