
import React, { useState } from 'react';
import { X, User as UserIcon, Smartphone, ShieldCheck, Loader2, MapPin, ChevronDown } from 'lucide-react';
import { User, UserAddress } from '../types';
import { PROVINCES } from '../geographyData';

interface SignUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToLogin: () => void;
  onSuccess: (user: User) => void;
  existingUsers: User[];
}

export const SignUpModal: React.FC<SignUpModalProps> = ({ isOpen, onClose, onSwitchToLogin, onSuccess, existingUsers }) => {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' });
  const [address, setAddress] = useState<UserAddress>({ province: '', district: '', ward: '', detail: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.phone.length < 10) {
      setError('Số điện thoại không hợp lệ');
      return;
    }

    if (!address.province || !address.district || !address.ward || !address.detail) {
      setError('Vui lòng cung cấp địa chỉ giao hàng đầy đủ');
      return;
    }

    if (existingUsers.find(u => u.phone === formData.phone)) {
      setError('Số điện thoại này đã được đăng ký thành viên!');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      const newUser: User = {
        phone: formData.phone,
        name: formData.name,
        email: formData.email,
        role: 'member',
        address: address
      };
      setTimeout(() => {
        onSuccess(newUser);
        setSuccess(false);
        onClose();
      }, 2000);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-cyan-950/80 backdrop-blur-md">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-white rounded-[40px] shadow-2xl overflow-hidden animate-bounce-in p-10 max-h-[90vh] flex flex-col">
        <button onClick={onClose} className="absolute top-6 right-6 p-2"><X className="w-6 h-6 text-slate-400" /></button>

        <div className="flex-1 overflow-y-auto scrollbar-hide">
          {success ? (
            <div className="p-12 text-center animate-bounce-in">
              <div className="bg-emerald-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                <ShieldCheck className="w-12 h-12 text-emerald-600 animate-pulse" />
              </div>
              <h2 className="text-3xl font-black text-cyan-950 mb-4 tracking-tight">Chào mừng thành viên!</h2>
              <p className="text-slate-500 leading-relaxed">Đăng ký thành công bằng số điện thoại <strong>{formData.phone}</strong>.</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-black text-cyan-950 tracking-tight">Đăng ký thành viên</h2>
                <p className="text-sm font-bold text-slate-400 mt-2">Đặc sản Biển Đồng - Tự hào quê hương Vĩnh Long</p>
              </div>

              {error && <div className="p-4 bg-rose-50 text-rose-600 text-xs font-bold rounded-2xl border border-rose-100 text-center animate-shake">{error}</div>}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div className="relative">
                    <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="tel" placeholder="Số điện thoại" required className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                  </div>
                  <div className="relative">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="text" placeholder="Họ và tên" required className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-sm" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                  </div>
                </div>

                <div className="space-y-3 bg-slate-50 p-6 rounded-3xl border border-slate-100">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-cyan-700" />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Địa chỉ giao hàng</span>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-3">
                    <div className="relative">
                      <select 
                        required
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
                        required
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-sm"
                        value={address.district}
                        onChange={e => setAddress({...address, district: e.target.value})}
                      />
                      <input 
                        type="text" 
                        placeholder="Phường/Xã" 
                        required
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-sm"
                        value={address.ward}
                        onChange={e => setAddress({...address, ward: e.target.value})}
                      />
                    </div>

                    <input 
                      type="text" 
                      placeholder="Số nhà, tên đường..." 
                      required
                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-sm"
                      value={address.detail}
                      onChange={e => setAddress({...address, detail: e.target.value})}
                    />
                  </div>
                </div>

                <button type="submit" disabled={loading} className="w-full bg-cyan-700 text-white py-5 rounded-[24px] font-black text-sm uppercase tracking-widest active:scale-95 shadow-xl">
                  {loading ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : 'Xác nhận Đăng ký'}
                </button>
              </form>
              <div className="text-center pt-4 border-t border-slate-50"><p className="text-sm font-bold text-slate-400">Đã là thành viên? <button onClick={onSwitchToLogin} className="text-cyan-700 font-black">Đăng nhập</button></p></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
