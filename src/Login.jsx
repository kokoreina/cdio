import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronRight, Facebook, Loader2, ShieldCheck, FileText, Zap, PieChart, FileSearch } from 'lucide-react';
import api from './lib/api';
import { saveAuth } from './utils/auth';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [mode, setMode] = useState(location.state?.mode || 'login');
  const [isLoading, setIsLoading] = useState(false);
  const [passwords, setPasswords] = useState({ password: '', confirm: '' });
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
  });

  useEffect(() => {
    if (location.state?.mode) {
      setMode(location.state.mode);
    }
  }, [location.state]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === 'password') {
      setPasswords((prev) => ({ ...prev, password: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (mode === 'register' && passwords.password !== passwords.confirm) {
      alert('Mật khẩu xác nhận chưa khớp.');
      return;
    }

    setIsLoading(true);
    try {
      const endpoint = mode === 'register' ? '/auth/register' : '/auth/login';
      const payload =
        mode === 'register'
          ? form
          : {
              email: form.email,
              password: form.password,
            };

      const { data } = await api.post(endpoint, payload);
      saveAuth(data);
      navigate('/dashboard');
    } catch (error) {
      const message = error.response?.data?.message;
      alert(Array.isArray(message) ? message.join('\n') : message || 'Không thể kết nối backend.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen w-full bg-white flex overflow-hidden font-sans">
      <div className="w-full lg:w-[60%] h-full flex items-center justify-center p-8 md:p-12 bg-white relative">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
             style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h20v20H0z' fill='%231a1a1a'/%3E%3C/svg%3E")` }}
        />

        <div className="w-full max-w-[420px] relative z-10">
          <div className="mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 mb-6">
              <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
              <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">AI Report Processing</span>
            </div>
            <h1 className="text-4xl font-black text-[#1A1A1A] tracking-tighter mb-3">
              {mode === 'login' ? 'Sign In' : 'Get Started'}
            </h1>
            <p className="text-slate-400 text-sm font-medium">Automated word-to-report synthesis system.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div className="grid grid-cols-2 gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
                <input type="text" placeholder="Full Name" value={form.fullName} onChange={(e) => handleChange('fullName', e.target.value)} className="w-full px-5 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-500 outline-none transition-all text-sm font-medium" required />
                <input type="tel" placeholder="Phone" value={form.phone} onChange={(e) => handleChange('phone', e.target.value)} className="w-full px-5 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-500 outline-none transition-all text-sm font-medium" required />
              </div>
            )}

            <div className="relative group">
               <input type="email" placeholder="Work Email" value={form.email} onChange={(e) => handleChange('email', e.target.value)} className="w-full px-5 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-500 outline-none transition-all text-sm font-medium" required />
            </div>

            <div className="relative">
              <input type="password" placeholder="Password" value={form.password} onChange={(e) => handleChange('password', e.target.value)} className="w-full px-5 py-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-500 outline-none transition-all text-sm font-medium" required />
              {mode === 'login' && <button type="button" onClick={() => alert('Bản này chưa làm quên mật khẩu')} className="absolute right-4 top-4 text-[10px] font-bold text-slate-400 hover:text-indigo-600 uppercase">Forgot?</button>}
            </div>

            {mode === 'register' && (
              <div className="relative animate-in fade-in slide-in-from-top-2 duration-300">
                <input type="password" placeholder="Confirm Password" className={`w-full px-5 py-4 bg-slate-50 border rounded-2xl focus:bg-white outline-none transition-all text-sm font-medium ${passwords.confirm && passwords.password !== passwords.confirm ? 'border-red-200' : 'border-transparent focus:border-indigo-500'}`} onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} required />
                {passwords.confirm && passwords.password === passwords.confirm && <ShieldCheck size={18} className="absolute right-4 top-4 text-emerald-500" />}
              </div>
            )}

            <button disabled={isLoading} type="submit" className="w-full bg-[#1A1A1A] hover:bg-black text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all shadow-xl shadow-black/5 active:scale-[0.98] mt-2">
              {isLoading ? <Loader2 className="animate-spin" size={20} /> : (mode === 'login' ? 'Continue to Dashboard' : 'Create Account')}
              {!isLoading && <ChevronRight size={18} />}
            </button>
          </form>

          <div className="mt-8 text-center border-t border-slate-50 pt-6">
            <p className="text-xs font-medium text-slate-400 mb-2">
              {mode === 'login' ? "Don't have an account yet?" : 'Already a member of DocuSync?'}
            </p>
            <button
              onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
              className="text-xs font-black text-[#1A1A1A] hover:text-indigo-600 transition-all uppercase tracking-widest border-b-2 border-black hover:border-indigo-600 pb-0.5"
            >
              {mode === 'login' ? 'Register New Account' : 'Back to Sign In'}
            </button>
          </div>

          <div className="flex gap-3 mt-8">
            <button className="flex-1 flex items-center justify-center gap-2 py-3 border border-slate-100 rounded-xl hover:bg-slate-50 transition-all font-bold text-[11px] text-slate-600 uppercase">
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-4 h-4" alt="google" /> Google
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-3 border border-slate-100 rounded-xl hover:bg-slate-50 transition-all font-bold text-[11px] text-slate-600 uppercase">
              <Facebook size={16} className="text-[#1877F2] fill-[#1877F2]" /> Facebook
            </button>
          </div>

          <div className="mt-10 pt-8 flex justify-between">
             <div className="flex flex-col gap-1 items-center">
                <FileText size={18} className="text-indigo-500/70 mb-1"/>
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter text-center">Word Parsing</span>
             </div>
             <div className="flex flex-col gap-1 items-center">
                <Zap size={18} className="text-amber-500/70 mb-1"/>
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter text-center">Synthesis</span>
             </div>
             <div className="flex flex-col gap-1 items-center">
                <PieChart size={18} className="text-emerald-500/70 mb-1"/>
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter text-center">Data Insight</span>
             </div>
          </div>
        </div>
      </div>

      <div className="hidden lg:flex lg:w-[40%] h-full bg-[#F3F2EE] flex-col justify-between p-16 relative">
        <div className="relative z-10">
          <h2 className="text-5xl font-light text-[#1A1A1A] leading-none tracking-tighter mb-6">
            Synthesize <br/>
            <span className="font-serif italic text-6xl">Intelligence.</span>
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
            Transform raw Word documents into structured, comprehensive reports using advanced AI-powered extraction.
          </p>
        </div>

        <div className="relative flex items-center justify-center py-12">
            <div className="w-64 h-80 bg-white rounded-3xl shadow-2xl rotate-3 flex flex-col p-6 relative overflow-hidden transition-transform hover:rotate-0 duration-500">
                <div className="w-12 h-1.5 bg-slate-100 rounded-full mb-4" />
                <div className="space-y-3">
                    <div className="w-full h-2 bg-slate-50 rounded" />
                    <div className="w-full h-2 bg-slate-50 rounded" />
                    <div className="w-[80%] h-2 bg-slate-50 rounded" />
                </div>
                <div className="mt-auto flex justify-between items-end">
                    <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center">
                       <FileText size={20} className="text-indigo-500" />
                    </div>
                    <div className="w-20 h-8 bg-[#1A1A1A] rounded-lg" />
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                   <FileSearch size={48} className="text-indigo-500/10" />
                </div>
            </div>
            <div className="absolute top-1/2 right-4 w-32 h-20 bg-emerald-500/10 backdrop-blur-md border border-emerald-500/20 rounded-2xl -rotate-6 shadow-xl flex items-center justify-center">
                <div className="w-16 h-1 bg-emerald-500/20 rounded-full" />
            </div>
        </div>

        <div className="flex justify-between items-center text-[10px] font-black text-slate-400 uppercase tracking-widest relative z-10">
          <span>v2.0 // DOCUSYNC AI</span>
          <span>© 2026 TC GROUP</span>
        </div>
      </div>
    </div>
  );
};

export default Login;
