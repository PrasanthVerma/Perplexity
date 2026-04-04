import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { UseAuth } from '../hooks/useAuth';

const Login = () => {
  const navigate = useNavigate();

  const { handleLogin } = UseAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleForm = async (e) => {
    e.preventDefault();
    console.log('Login submitted:', { email, password });
    const success = await handleLogin({ email, password });
    if (success) {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 font-sans text-neutral-200 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Neon Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/30 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-600/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="w-full max-w-md relative z-10 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-10 shadow-2xl top-0">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 mb-5 shadow-[0_0_15px_rgba(99,102,241,0.4)]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white mb-2">Welcome Back</h1>
          <p className="text-neutral-400 text-sm font-medium">Log in to your Luminary account</p>
        </div>

        <form onSubmit={handleForm} className="space-y-5">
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

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-medium text-neutral-300" htmlFor="password">
                Password
              </label>
              <a href="#" className="text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors">
                Forgot pass?
              </a>
            </div>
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

          <label className="flex items-center space-x-3 cursor-pointer py-2">
            <div className="relative flex items-center justify-center">
              <input type="checkbox" className="peer w-5 h-5 appearance-none border border-white/20 rounded-md bg-black/40 checked:bg-indigo-500 checked:border-indigo-500 transition-all" />
              <svg className="absolute w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
            </div>
            <span className="text-sm text-neutral-400 font-medium">Keep me logged in</span>
          </label>

          <button
            type="submit"
            className="w-full mt-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3.5 rounded-xl shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all active:scale-[0.98] flex justify-center items-center gap-2"
          >
            <span>Sign In</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/10 text-center text-sm font-medium text-neutral-400">
          New to Luminary?{' '}
          <a href="/register" className="text-indigo-400 hover:text-indigo-300 transition-colors">
            Create an account
          </a>
        </div>
      </div>
    </div>
  );
};

export default Login;
