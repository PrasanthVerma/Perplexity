import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { UseAuth } from '../hooks/useAuth';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { handleRegister } = UseAuth();
  const navigate = useNavigate();

  const handleForm = (e) => {
    e.preventDefault();

    handleRegister({ username: name, email, password });

    
  };

  return (
    <div className="min-h-screen bg-neutral-950 font-sans text-neutral-200 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Neon Elements */}
      <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/20 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-lg relative z-10 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-10 shadow-2xl">
        <div className="mb-10 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 mb-5 shadow-[0_0_15px_rgba(99,102,241,0.4)]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" /></svg>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white mb-2">Create Account</h1>
          <p className="text-neutral-400 text-sm font-medium">Join the Luminary ecosystem today</p>
        </div>

        <form onSubmit={handleForm} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-neutral-300" htmlFor="name">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full bg-black/40 border border-white/5 text-white rounded-xl px-4 py-3.5 outline-none focus:border-indigo-500/70 focus:ring-4 focus:ring-indigo-500/20 transition-all placeholder:text-neutral-600"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-neutral-300" htmlFor="email">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full bg-black/40 border border-white/5 text-white rounded-xl px-4 py-3.5 outline-none focus:border-indigo-500/70 focus:ring-4 focus:ring-indigo-500/20 transition-all placeholder:text-neutral-600"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-neutral-300" htmlFor="password">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-black/40 border border-white/5 text-white rounded-xl px-4 py-3.5 outline-none focus:border-indigo-500/70 focus:ring-4 focus:ring-indigo-500/20 transition-all placeholder:text-neutral-600"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3.5 rounded-xl shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all active:scale-[0.98]"
          >
            Create Account
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/10 text-center text-sm font-medium text-neutral-400">
          Already have an account?{' '}
          <a href="/login" className="text-indigo-400 hover:text-indigo-300 transition-colors">
            Sign in instead
          </a>
        </div>
      </div>
    </div>
  );
};

export default Register;
