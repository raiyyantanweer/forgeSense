import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  Building2, 
  Lock, 
  Mail, 
  User, 
  ArrowRight, 
  CheckCircle2, 
  Factory,
  KeyRound
} from 'lucide-react';
import { loginUser, registerUser } from '../services/api';
import forgesenseLogo from '../assets/forgesense-logo.png';

export default function AuthModal({ isOpen, onClose, initialMode = 'signin', onAuthSuccess }) {
  const [mode, setMode] = useState(initialMode); // 'signin' | 'signup'
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('Tata Steel Limited (India)');
  const [facilityName, setFacilityName] = useState('Jamshedpur 3.2 MTPA Integrated Steel Works');
  const [role, setRole] = useState('INDUSTRY_USER');

  if (!isOpen) return null;

  const handleQuickLogin = (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    handleSubmit(null, demoEmail, demoPassword);
  };

  const handleSubmit = async (e, overrideEmail, overridePass) => {
    if (e) e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    const submitEmail = overrideEmail || email;
    const submitPass = overridePass || password;

    try {
      if (mode === 'signin') {
        const res = await loginUser(submitEmail.trim(), submitPass);
        onAuthSuccess(res.user);
        onClose();
      } else {
        const res = await registerUser({
          email: submitEmail.trim(),
          password: submitPass,
          full_name: fullName.trim() || submitEmail.split('@')[0],
          organization_name: companyName.trim() || 'Indian Metallurgy Enterprises',
          facility_name: facilityName.trim() || 'Primary Smelter',
          role
        });
        onAuthSuccess(res.user);
        onClose();
      }
    } catch (err) {
      setErrorMsg(err.message || 'Authentication error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-navy-950/70 backdrop-blur-xs flex items-center justify-center z-50 p-4 text-left font-sans">
      <div className="bg-white rounded-3xl max-w-md w-full shadow-elevated border border-navy-200 overflow-hidden flex flex-col">
        
        {/* Modal Top Header */}
        <div className="bg-navy-900 text-white p-6 pb-5 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-navy-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Prominent Brand Logo */}
          <div className="flex justify-center">
            <img 
              src={forgesenseLogo} 
              alt="ForgeSense - Automated LCA & Environmental Compliance" 
              className="h-14 w-auto mb-6 object-contain" 
            />
          </div>

          <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Enterprise Gateway • JWT Encrypted</span>
          </div>
          <h3 className="text-xl font-black text-white tracking-tight">
            {mode === 'signin' ? 'Sign In to ForgeSense' : 'Register Enterprise Access'}
          </h3>
          <p className="text-xs text-navy-300 mt-0.5">
            {mode === 'signin' 
              ? 'Access your facility’s deterministic LCA models & BRSR reports.' 
              : 'Deploy deterministic LCA for your Indian metallurgical plant.'}
          </p>

          {/* Mode Tabs */}
          <div className="mt-4 flex rounded-xl bg-navy-950 p-1 border border-navy-800 text-xs font-bold">
            <button
              onClick={() => { setMode('signin'); setErrorMsg(''); }}
              className={`flex-1 py-1.5 rounded-lg transition ${
                mode === 'signin' ? 'bg-emerald-cta text-white shadow-xs' : 'text-navy-300 hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setMode('signup'); setErrorMsg(''); }}
              className={`flex-1 py-1.5 rounded-lg transition ${
                mode === 'signup' ? 'bg-emerald-cta text-white shadow-xs' : 'text-navy-300 hover:text-white'
              }`}
            >
              Sign Up / Request Access
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4">
          
          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            {mode === 'signup' && (
              <>
                <div>
                  <label className="block font-bold text-navy-800 mb-1">Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-navy-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rajesh Sharma"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 border border-navy-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none text-navy-900 font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-navy-800 mb-1">Company / Enterprise</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Tata Steel / JSW"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full px-3 py-2.5 border border-navy-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none text-navy-900 font-medium"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-navy-800 mb-1">Plant Location</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Jamshedpur / Bellary"
                      value={facilityName}
                      onChange={(e) => setFacilityName(e.target.value)}
                      className="w-full px-3 py-2.5 border border-navy-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none text-navy-900 font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-navy-800 mb-1">Role Persona</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full px-3 py-2.5 border border-navy-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none text-navy-900 font-semibold"
                  >
                    <option value="INDUSTRY_USER">Plant Manager / Metallurgical Engineer</option>
                    <option value="SUSTAINABILITY_ANALYST">Senior LCA Expert / ESG Auditor</option>
                    <option value="SYSTEM_ADMIN">Enterprise Compliance Administrator</option>
                  </select>
                </div>
              </>
            )}

            <div>
              <label className="block font-bold text-navy-800 mb-1">Enterprise Work Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-navy-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  placeholder="name@tatasteel.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 border border-navy-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none text-navy-900 font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-navy-800 mb-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-navy-400 absolute left-3 top-3" />
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 border border-navy-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none text-navy-900 font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-emerald-cta hover:bg-emerald-700 active:scale-95 text-white font-bold rounded-xl shadow-card transition flex items-center justify-center space-x-2 text-xs mt-2 disabled:opacity-50"
            >
              <span>{loading ? 'Authenticating...' : mode === 'signin' ? 'Sign In to Workspace' : 'Create Enterprise Account'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Demo Login Preset Buttons for Enterprise Evaluator */}
          {mode === 'signin' && (
            <div className="pt-3 border-t border-navy-100 space-y-2">
              <span className="text-[10px] uppercase tracking-wider font-bold text-navy-400 block text-center">
                Instant 1-Click Indian Enterprise Persona Login
              </span>
              <div className="grid grid-cols-1 gap-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => handleQuickLogin('rajesh.sharma@tatasteel.com', 'admin123')}
                  className="w-full text-left px-3 py-2 rounded-xl bg-navy-50 hover:bg-navy-100 border border-navy-200 text-navy-800 font-medium flex items-center justify-between transition"
                >
                  <div className="truncate">
                    <span className="font-bold block text-navy-900">Rajesh Sharma (Plant Manager)</span>
                    <span className="text-[10px] text-navy-500">Tata Steel • Jamshedpur Works</span>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Industry User
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickLogin('ananya.sen@esg-india.com', 'admin123')}
                  className="w-full text-left px-3 py-2 rounded-xl bg-navy-50 hover:bg-navy-100 border border-navy-200 text-navy-800 font-medium flex items-center justify-between transition"
                >
                  <div className="truncate">
                    <span className="font-bold block text-navy-900">Dr. Ananya Sen (Senior LCA Expert)</span>
                    <span className="text-[10px] text-navy-500">SEBI BRSR & ISO 14044 Assessor</span>
                  </div>
                  <span className="text-[10px] font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                    LCA Analyst
                  </span>
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Footer Guarantee */}
        <div className="px-6 py-3 bg-navy-50 border-t border-navy-100 flex items-center justify-between text-[11px] text-navy-500">
          <span className="flex items-center space-x-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Strict Deterministic Isolation</span>
          </span>
          <span className="font-mono text-[10px]">ISO 14040/44 & BRSR Core</span>
        </div>

      </div>
    </div>
  );
}
