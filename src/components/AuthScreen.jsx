import React, { useState } from 'react';
import {
  Sparkles,
  NotebookPen,
  CheckCircle2,
  ArrowRight,
  Mail,
  Lock,
  User,
  Briefcase,
  Eye,
  EyeOff,
  ShieldCheck,
} from 'lucide-react';
import { CURRENT_USER } from '../data/crmData';

const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80',
];

export default function AuthScreen({ onAuthenticated }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('alex.rivera@taskorbit.io');
  const [password, setPassword] = useState('orbit2026');
  const [selectedAvatar, setSelectedAvatar] = useState(AVATAR_PRESETS[0]);
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid work email address.');
      return;
    }
    if (password.trim().length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }

    if (mode === 'signup') {
      if (!name.trim()) {
        setError('Please enter your full name.');
        return;
      }
      onAuthenticated({
        name: name.trim(),
        role: role.trim() || 'Operations & Product Lead',
        email: email.trim(),
        avatar: selectedAvatar,
      });
      return;
    }

    // Login mode
    const savedUsersRaw = localStorage.getItem('orbitmeet_registered_users');
    let savedUsers = [];
    try {
      savedUsers = savedUsersRaw ? JSON.parse(savedUsersRaw) : [];
    } catch {
      savedUsers = [];
    }

    const matched = savedUsers.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (matched) {
      onAuthenticated(matched);
    } else {
      const inferredName =
        email.trim().toLowerCase() === 'alex.rivera@taskorbit.io'
          ? CURRENT_USER.name
          : email
              .split('@')[0]
              .replace(/[._-]+/g, ' ')
              .replace(/\b\w/g, (c) => c.toUpperCase());

      onAuthenticated({
        name: inferredName,
        role:
          email.trim().toLowerCase() === 'alex.rivera@taskorbit.io'
            ? CURRENT_USER.role
            : 'Workspace Member',
        email: email.trim(),
        avatar: CURRENT_USER.avatar,
      });
    }
  };

  const handleDemoLogin = () => {
    onAuthenticated({
      name: CURRENT_USER.name,
      role: CURRENT_USER.role,
      email: 'alex.rivera@taskorbit.io',
      avatar: CURRENT_USER.avatar,
    });
  };

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-[#121315] flex flex-col justify-between p-5 sm:p-8">
      {/* Top Brand Header matching dashboard */}
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-[#121315] flex items-center justify-center shadow-sm">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="12" r="3.2" fill="#C5FA64" />
            </svg>
          </div>
          <div className="leading-tight">
            <div className="font-bold text-base tracking-tight text-[#121315]">TaskOrbit</div>
            <div className="text-[10px] font-medium text-neutral-400 -mt-0.5 tracking-wide">
              CRM · ORBITMEET
            </div>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 bg-[#121315] text-white px-4 py-2 rounded-full text-xs font-medium shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#C5FA64] animate-pulse" />
          <span>Meeting Notes & 1-Touch Report Workspace</span>
        </div>
      </div>

      {/* Main Split Card */}
      <div className="max-w-5xl w-full mx-auto my-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Login / Sign Up Form Card */}
        <div className="lg:col-span-7 bg-white rounded-[30px] p-6 sm:p-9 border border-black/[0.05] shadow-[0_12px_40px_rgba(0,0,0,0.05)] flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div>
                <h1 className="text-[28px] font-extrabold tracking-tight leading-none">
                  HELI<span className="text-[#8CE02C]">X</span>
                  <span className="font-light">CRM</span>
                </h1>
                <p className="text-xs text-neutral-500 mt-1.5">
                  {mode === 'login'
                    ? 'Sign in to join live meetings, activate notes, and summarize reports.'
                    : 'Create your workspace profile to start solving live client problems.'}
                </p>
              </div>

              {/* Pill Switcher: Login / Sign Up */}
              <div className="flex items-center bg-[#F4F5F7] p-1 rounded-full border border-black/5">
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setError('');
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                    mode === 'login'
                      ? 'bg-[#121315] text-white shadow-xs'
                      : 'text-neutral-500 hover:text-[#121315]'
                  }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setError('');
                    if (email === 'alex.rivera@taskorbit.io') setEmail('');
                    if (password === 'orbit2026') setPassword('');
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                    mode === 'signup'
                      ? 'bg-[#121315] text-white shadow-xs'
                      : 'text-neutral-500 hover:text-[#121315]'
                  }`}
                >
                  Sign Up
                </button>
              </div>
            </div>

            {error && (
              <div className="mb-4 px-4 py-2.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              {mode === 'signup' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-neutral-600 mb-1.5">
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Jordan Lee"
                          className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#F6F7F9] border border-black/5 focus:border-[#121315] focus:bg-white outline-none text-xs font-medium transition"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-neutral-600 mb-1.5">
                        Role / Title
                      </label>
                      <div className="relative">
                        <Briefcase className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                          placeholder="e.g. VP Operations"
                          className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#F6F7F9] border border-black/5 focus:border-[#121315] focus:bg-white outline-none text-xs font-medium transition"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-neutral-600 mb-1.5">
                      Choose Profile Avatar
                    </label>
                    <div className="flex items-center gap-2.5">
                      {AVATAR_PRESETS.map((av) => (
                        <button
                          key={av}
                          type="button"
                          onClick={() => setSelectedAvatar(av)}
                          className={`rounded-full p-0.5 transition cursor-pointer ${
                            selectedAvatar === av
                              ? 'ring-2 ring-[#121315] bg-[#C5FA64]'
                              : 'opacity-70 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={av}
                            alt="Avatar choice"
                            className="w-9 h-9 rounded-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-[11px] font-bold text-neutral-600 mb-1.5">
                  Work Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#F6F7F9] border border-black/5 focus:border-[#121315] focus:bg-white outline-none text-xs font-medium transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-neutral-600 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full pl-10 pr-10 py-2.5 rounded-2xl bg-[#F6F7F9] border border-black/5 focus:border-[#121315] focus:bg-white outline-none text-xs font-medium transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-[#121315] cursor-pointer"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="submit"
                  className="flex-1 py-3 px-5 rounded-full bg-[#121315] hover:bg-neutral-800 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md transition cursor-pointer"
                >
                  <span>{mode === 'login' ? 'Sign In to Dashboard' : 'Create Account & Enter'}</span>
                  <ArrowRight className="w-4 h-4 text-[#C5FA64]" />
                </button>

                <button
                  type="button"
                  onClick={handleDemoLogin}
                  className="py-3 px-5 rounded-full bg-[#C5FA64] hover:bg-[#b6ee50] text-[#121315] text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Quick Demo Login</span>
                </button>
              </div>
            </form>
          </div>

          <div className="mt-6 pt-4 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-neutral-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              SOC2 Workspace Session Ready
            </span>
            <button
              type="button"
              onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
              className="font-semibold text-[#121315] hover:underline cursor-pointer"
            >
              {mode === 'login' ? "Don't have an account? Sign Up" : 'Already registered? Login'}
            </button>
          </div>
        </div>

        {/* Right: Dark Preview Card matching the Meeting & Notes aesthetic */}
        <div className="lg:col-span-5 bg-[#121315] text-white rounded-[30px] p-6 sm:p-7 flex flex-col justify-between shadow-[0_24px_60px_rgba(18,19,21,0.22)]">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C5FA64] text-[#121315] text-[10.5px] font-bold">
              <Sparkles className="w-3 h-3" />
              ORBITMEET WORKSPACE
            </span>

            <h2 className="text-xl font-bold tracking-tight mt-4 leading-snug">
              Capture Live Meeting Notes & Solve Critical Problems in 1 Touch.
            </h2>
            <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
              Every call connects directly to your CRM deals, problem telemetry, and daily action board.
            </p>

            <div className="mt-6 space-y-3">
              <div className="rounded-2xl bg-[#1A1C20] border border-white/[0.07] p-3.5 flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#C5FA64]/15 text-[#C5FA64] flex items-center justify-center shrink-0">
                  <NotebookPen className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold">Activate In-Meeting Notes</div>
                  <div className="text-[11px] text-neutral-400 mt-0.5">
                    Tag blockers, decisions, and metrics on a live glowing timeline while on call.
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#1A1C20] border border-white/[0.07] p-3.5 flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#C5FA64]/15 text-[#C5FA64] flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold">1-Touch Report Summary</div>
                  <div className="text-[11px] text-neutral-400 mt-0.5">
                    Generate an executive report & push action items straight to Your Days Tasks.
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#1A1C20] border border-white/[0.07] p-3.5 flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#C5FA64]/15 text-[#C5FA64] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold">Solve Current Industry Problems</div>
                  <div className="text-[11px] text-neutral-400 mt-0.5">
                    Track AI security audits, cloud GPU cost spikes, and 45-day onboarding churn.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-neutral-400">
            <span>Demo Credentials Pre-filled</span>
            <span className="text-[#C5FA64] font-semibold">Ready in 1 Click</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl w-full mx-auto text-center text-[11px] text-neutral-400">
        TaskOrbit · HELIXCRM — Active Meeting Intelligence & Problem Resolution Suite
      </div>
    </div>
  );
}
