
import React, { useState, useEffect } from 'react';
import { X, User as UserIcon, Smartphone, Lock, Save, Loader2, ShieldCheck, Mail, MapPin, ChevronDown, Clock } from 'lucide-react';
import { User, UserAddress } from '../types';
import { PROVINCES } from '../geographyData';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  onUpdate: (updatedUser: User) => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({ isOpen, onClose, user, onUpdate }) => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [address, setAddress] = useState<UserAddress>({ province: '', district: '', ward: '', detail: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (user && isOpen) {
      setFormData({ 
        name: user.name, 
        email: user.email || '',
        password: user.password || '', 
        confirmPassword: user.password || '' 
      });
      setAddress(user.address || { province: '', district: '', ward: '', detail: '' });
      setError('');
      setSuccess(false);
    }
  }, [user, isOpen]);

  if (!isOpen || !user) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.name.trim().length < 2) {
      setError('Họ tên quá ngắn');
      return;
    }

    if (formData.password && formData.password !== formData.confirmPassword) {
      setError('Mật khẩu xác nhận không khớp');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const updatedUser: User = {
        ...user,
        name: formData.name,
        email: formData.email,
        password: formData.password,
        address: address
      };
      onUpdate(updatedUser);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 1500);
    }, 1000);
  };

  const isVinhLong = address.province === "Vĩnh Long";

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-cyan-950/80 backdrop-blur-md">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-white rounded-[40px] shadow-2xl overflow-hidden animate-bounce-in p-10 max-h-[90vh] flex flex-col">
        <button onClick={onClose} className="absolute top-6 right-6 p-2"><X className="w-6 h-6 text-slate-400" /></button>

        <div className="text-center mb-6">
          <h2 className="text-3xl font-black text-cyan-950 tracking-tight">Trang cá nhân</h2>
          <p className="text-sm font-bold text-slate-400 mt-2">Cập nhật thông tin thành viên</p>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-hide">
          {error && <div className="mb-6 p-4 bg-rose-50 text-rose-600 text-xs font-bold rounded-2xl border border-rose-100 text-center animate-shake">{error}</div>}
          
          {success && (
            <div className="mb-6 p-4 bg-emerald-50 text-emerald-600 text-xs font-bold rounded-2xl border border-emerald-100 text-center flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4" /> Đã cập nhật thành công!
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Số điện thoại</label>
                <input type="tel" value={user.phone} readOnly className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl font-bold text-sm opacity-60 cursor-not-allowed" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Họ và tên</label>
                <input type="text" required className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-sm" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
            </div>

            <div className="space-y-4 bg-cyan-50/50 p-6 rounded-3xl border border-cyan-100">
               <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-cyan-700" />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Địa chỉ nhận hàng</span>
                  </div>
                  {address.province && (
                    <div className="flex items-center gap-1.5 px-2 py-1 bg-white rounded-lg border border-cyan-200">
                       <Clock className={`w-3 h-3 ${isVinhLong ? 'text-emerald-500' : 'text-amber-500'}`} />
                       <span className={`text-[9px] font-black uppercase ${isVinhLong ? 'text-emerald-600' : 'text-amber-600'}`}>
                         {isVinhLong ? 'Dưới 24h' : '2-4 ngày'}
                       </span>
                    </div>
                  )}
               </div>

               <div className="space-y-3">
                  <div className="relative">
                    <select 
                      className="w-full pl-4 pr-10 py-3 bg-white border border-slate-200 rounded-xl font-bold text-sm appearance-none"
                      value={address.province}
                      onChange={e => setAddress({...address, province: e.target.value})}
                    >
                      <option value="">-- Chọn Tỉnh/Thành phố --</option>
                      {PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input 
                      type="text" 
                      placeholder="Quận/Huyện" 
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-sm"
                      value={address.district}
                      onChange={e => setAddress({...address, district: e.target.value})}
                    />
                    <input 
                      type="text" 
                      placeholder="Phường/Xã" 
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-sm"
                      value={address.ward}
                      onChange={e => setAddress({...address, ward: e.target.value})}
                    />
                  </div>
                  <input 
                    type="text" 
                    placeholder="Địa chỉ chi tiết (Số nhà, đường...)"
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-sm"
                    value={address.detail}
                    onChange={e => setAddress({...address, detail: e.target.value})}
                  />
               </div>
            </div>

            <div className="space-y-3">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Đổi mật khẩu</label>
               <input type="password" placeholder="Mật khẩu mới (để trống nếu không đổi)" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-sm" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
               <input type="password" placeholder="Xác nhận mật khẩu" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-sm" value={formData.confirmPassword} onChange={e => setFormData({...formData, confirmPassword: e.target.value})} />
            </div>

            <button type="submit" disabled={loading} className="w-full bg-cyan-700 text-white py-4 rounded-2xl font-black text-sm uppercase tracking-widest active:scale-95 shadow-xl flex items-center justify-center gap-3 mt-4">
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Save className="w-5 h-5" /> Lưu thông tin</>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
