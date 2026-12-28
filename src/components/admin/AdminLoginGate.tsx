import React, { useState, useEffect } from 'react';
import {
  Leaf,
  Lock,
  ShieldCheck,
  User,
  Eye,
  EyeOff,
  ArrowLeft,
  AlertCircle,
  Loader2,
  KeyRound
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface AdminLoginGateProps {
  onReturnHome: () => void;
}

export const AdminLoginGate: React.FC<AdminLoginGateProps> = ({ onReturnHome }) => {
  const { adminAuth, checkAdminAuthStatus, setupAdminAccount, loginAdmin } = useApp();

  const [username, setUsername] = useState('admin@richmountbiofuels.com');
  const [displayName, setDisplayName] = useState('Richmount Biofuels Admin');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!adminAuth.checked) {
      checkAdminAuthStatus();
    }
  }, [adminAuth.checked]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (adminAuth.setupRequired) {
      if (password.length < 8) {
        setErrorMsg('Please choose a password with at least 8 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('Passwords do not match.');
        return;
      }
      setSubmitting(true);
      const res = await setupAdminAccount({
        username: username.trim(),
        password,
        displayName: displayName.trim()
      });
      setSubmitting(false);
      if (!res.ok) {
        setErrorMsg(res.error || 'Could not create administrator account.');
      }
      return;
    }

    setSubmitting(true);
    const res = await loginAdmin(username.trim(), password);
    setSubmitting(false);
    if (!res.ok) {
      setErrorMsg(res.error || 'Invalid credentials. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-[#edf3ea] flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md bg-white rounded-3xl border border-[#dce7d7] shadow-xl overflow-hidden">
        {/* Top Brand Header */}
        <div className="bg-gradient-to-br from-[#14351d] via-[#1b4d27] to-[#215930] px-6 py-7 text-white text-center relative">
          <div className="w-12 h-12 rounded-2xl bg-[#f5b342] text-[#172e18] flex items-center justify-center mx-auto mb-3 shadow-md">
            <Leaf className="w-6 h-6" />
          </div>
          <h1 className="font-heading text-xl font-black tracking-tight">
            RICHMOUNT BIOFUELS
          </h1>
          <p className="text-xs text-[#cde2c9] mt-1 font-medium">
            {adminAuth.setupRequired
              ? 'First-Time Administrator Account Setup'
              : 'Protected Website Management Dashboard'}
          </p>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          {!adminAuth.checked ? (
            <div className="py-10 flex flex-col items-center justify-center gap-3 text-gray-500 text-xs">
              <Loader2 className="w-6 h-6 text-[#2a6e3a] animate-spin" />
              <span>Checking administrator authentication status...</span>
            </div>
          ) : (
            <>
              {adminAuth.setupRequired ? (
                <div className="mb-5 p-3.5 rounded-xl bg-[#f0f7eb] border border-[#cbe1c3] text-xs text-[#1b4d27] flex items-start gap-2.5">
                  <KeyRound className="w-4 h-4 text-[#2a6e3a] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Create Your Administrator Login</p>
                    <p className="text-[11px] text-[#2d5836] mt-0.5 leading-relaxed">
                      No administrator account exists in SQL yet. Set your email/username and a strong password (8+ characters) to protect this dashboard.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mb-5 p-3.5 rounded-xl bg-[#f7faf5] border border-[#e3ede0] text-xs text-gray-600 flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#2a6e3a] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#172e18]">Administrator Verification Required</p>
                    <p className="text-[11px] text-gray-500 mt-0.5 leading-relaxed">
                      Sign in with your Richmount Biofuels administrator credentials to edit website content, products, social links, and SQL records.
                    </p>
                  </div>
                </div>
              )}

              {errorMsg && (
                <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2 font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {adminAuth.setupRequired && (
                  <div>
                    <label className="block text-xs font-bold text-[#172e18] mb-1">
                      Administrator Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                      <input
                        type="text"
                        required
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        placeholder="e.g. Richmount Biofuels Admin"
                        className="w-full pl-9 pr-3.5 py-2.5 text-sm rounded-xl border border-gray-300 bg-[#f9fbf7] focus:bg-white focus:border-[#2a6e3a] focus:outline-hidden"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-[#172e18] mb-1">
                    Username or Email
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      autoComplete="username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="admin@richmountbiofuels.com"
                      className="w-full pl-9 pr-3.5 py-2.5 text-sm rounded-xl border border-gray-300 bg-[#f9fbf7] focus:bg-white focus:border-[#2a6e3a] focus:outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172e18] mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete={adminAuth.setupRequired ? 'new-password' : 'current-password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={adminAuth.setupRequired ? 'Minimum 8 characters' : 'Enter your password'}
                      className="w-full pl-9 pr-10 py-2.5 text-sm rounded-xl border border-gray-300 bg-[#f9fbf7] focus:bg-white focus:border-[#2a6e3a] focus:outline-hidden"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600 cursor-pointer"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {adminAuth.setupRequired && (
                  <div>
                    <label className="block text-xs font-bold text-[#172e18] mb-1">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        autoComplete="new-password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter password"
                        className="w-full pl-9 pr-3.5 py-2.5 text-sm rounded-xl border border-gray-300 bg-[#f9fbf7] focus:bg-white focus:border-[#2a6e3a] focus:outline-hidden"
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#1b4d27] hover:bg-[#2a6e3a] disabled:opacity-60 text-white font-bold text-sm py-3 rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Verifying...</span>
                    </>
                  ) : adminAuth.setupRequired ? (
                    <span>Create Admin Account &amp; Enter Dashboard</span>
                  ) : (
                    <span>Sign In to Admin Dashboard</span>
                  )}
                </button>
              </form>
            </>
          )}

          <div className="mt-6 pt-5 border-t border-gray-100 flex items-center justify-between text-xs">
            <button
              type="button"
              onClick={onReturnHome}
              className="inline-flex items-center gap-1.5 text-gray-600 hover:text-[#1b4d27] font-semibold transition cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Website</span>
            </button>
            <span className="text-[11px] text-gray-400">SQL-Verified Access</span>
          </div>
        </div>
      </div>
    </div>
  );
};
