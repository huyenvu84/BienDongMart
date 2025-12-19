
import React, { useState, useEffect } from 'react';
import { X, Lock, User as UserIcon, ArrowRight, Smartphone, Loader2, BellRing } from 'lucide-react';
import { User } from '../types';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: User) => void;
  onSwitchToSignUp: () => void;
  registeredUsers: User[];
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLogin, onSwitchToSignUp, registeredUsers }) => {
  const [method, setMethod] = useState<'password' | 'otp'>('otp');
  const [otpStep, setOtpStep] = useState<'phone' | 'verify'>('phone');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showOtpToast, setShowOtpToast] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setMethod('otp');
      setOtpStep('phone');
      setError('');
      setShowOtpToast(false);
      setOtp('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    setTimeout(() => {
      setLoading(false);
      if (username === 'admin' && password === 'admin123') {
        onLogin({ phone: '0000000000', name: 'Quản trị viên', role: 'admin' });
      } else {
        setError('Sai tài khoản hoặc mật khẩu Quản trị');
      }
    }, 1000);
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const user = registeredUsers.find(u => u.phone === phone);
    
    if (!phone.length) { setError('Vui lòng nhập số điện thoại'); return; }
    if (!user) { setError('Số điện thoại này chưa được đăng ký thành viên!'); return; }
    
    setLoading(true);
    setError('');
    setTimeout(() => {
      setLoading(false);
      setOtpStep('verify');
      setShowOtpToast(true);
      setTimeout(() => setShowOtpToast(false), 8000);
    }, 1200);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (otp === '123456') {
        const user = registeredUsers.find(u => u.phone === phone);
        if (user) onLogin(user);
      } else {
        setError('Mã xác thực 123456 không đúng');
      }
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-cyan-950/80 backdrop-blur-md">
      <div className="absolute inset-0" onClick={onClose} />
      
      {showOtpToast && (
        <div className="absolute top-8 left-1/2 -translate-x-1/2 z-[110] bg-amber-500 text-cyan-950 p-4 rounded-2xl shadow-2xl flex items-center gap-4 animate-bounce-in">
          <BellRing className="w-6 h-6 animate-ring" />
          <p className="text-sm font-black">Mã OTP: <span className="underline">123456</span></p>
        </div>
      )}

      <div className="relative bg-white w-full max-w-md rounded-[40px] shadow-2xl overflow-hidden animate-bounce-in p-10">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-black text-cyan-950 tracking-tight">Đăng nhập</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full"><X className="w-6 h-6 text-slate-400" /></button>
        </div>

        {error && <div className="mb-6 p-4 bg-rose-50 text-rose-600 text-xs font-bold rounded-2xl border border-rose-100 text-center animate-shake">{error}</div>}

        {method === 'otp' ? (
          <div className="space-y-4">
            {otpStep === 'phone' ? (
              <form onSubmit={handleSendOtp} className="space-y-4">
                <div className="relative group">
                  <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold" placeholder="Số điện thoại thành viên" />
                </div>
                <button type="submit" disabled={loading} className="w-full bg-cyan-700 text-white py-5 rounded-[24px] font-black text-sm uppercase tracking-widest active:scale-95 shadow-xl">
                  {loading ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : 'Gửi mã xác thực'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-6">
                <input type="text" value={otp} onChange={e => setOtp(e.target.value)} maxLength={6} className="w-full py-6 bg-slate-50 border-2 border-slate-100 rounded-3xl text-3xl font-black text-center tracking-[0.5em]" placeholder="000000" />
                <button type="submit" disabled={loading || otp.length < 6} className="w-full bg-amber-500 text-cyan-950 py-5 rounded-[24px] font-black text-sm uppercase tracking-widest active:scale-95">Đăng nhập</button>
              </form>
            )}
            <div className="text-center pt-2">
              <button type="button" onClick={() => setMethod('password')} className="text-xs font-black text-slate-400 uppercase tracking-widest">Dành cho Quản trị viên</button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div className="relative group">
              <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input type="text" value={username} onChange={e => setUsername(e.target.value)} className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold" placeholder="Tên đăng nhập Admin" />
            </div>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold" placeholder="Mật khẩu" />
            </div>
            <button type="submit" disabled={loading} className="w-full bg-cyan-700 text-white py-5 rounded-[24px] font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 active:scale-95">
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Đăng nhập Quản trị'}
            </button>
            <div className="text-center pt-2">
              <button type="button" onClick={() => setMethod('otp')} className="text-xs font-black text-cyan-700 uppercase tracking-widest">Quay lại đăng nhập Thành viên</button>
            </div>
          </form>
        )}

        <div className="mt-8 pt-8 border-t border-slate-50 text-center">
          <p className="text-sm font-bold text-slate-400">Bạn là thành viên mới? <button onClick={onSwitchToSignUp} className="text-cyan-700 font-black border-b border-cyan-100">Đăng ký ngay</button></p>
        </div>
      </div>
    </div>
  );
};
