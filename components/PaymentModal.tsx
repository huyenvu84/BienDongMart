
import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Copy, Loader2, ArrowRight, MapPin, Clock, ChevronDown, User, Phone, Home, Zap, Truck } from 'lucide-react';
import { PaymentMethod, UserAddress, CartItem } from '../types';
import { formatPrice, calculateShippingFee } from '../utils';
import { PROVINCES } from '../geographyData';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  method: PaymentMethod | null;
  totalAmount: number;
  onConfirm: (customerData: { name: string, phone: string, address: string, addressDetails: UserAddress }) => void;
  defaultCustomer: { name: string, phone: string, addressDetails?: UserAddress };
  items: CartItem[];
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, method, totalAmount, onConfirm, defaultCustomer, items }) => {
  const [step, setStep] = useState<'customer' | 'info' | 'qr' | 'success'>('customer');
  const [loading, setLoading] = useState(false);
  const [customer, setCustomer] = useState({ name: defaultCustomer.name, phone: defaultCustomer.phone });
  const [address, setAddress] = useState<UserAddress>(defaultCustomer.addressDetails || { province: '', district: '', ward: '', detail: '' });
  const [countdown, setCountdown] = useState(3);

  // Tính phí vận chuyển dựa trên tỉnh thành hiện tại trong form
  const currentShippingFee = calculateShippingFee(items, address.province);

  useEffect(() => {
    if (isOpen) {
      setStep('customer');
      setCustomer({ name: defaultCustomer.name, phone: defaultCustomer.phone });
      setAddress(defaultCustomer.addressDetails || { province: '', district: '', ward: '', detail: '' });
      setCountdown(3);
    }
  }, [isOpen, defaultCustomer]);

  useEffect(() => {
    let timer: any;
    if (step === 'success' && countdown > 0) {
      timer = setInterval(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
    } else if (step === 'success' && countdown === 0) {
      onClose();
    }
    return () => clearInterval(timer);
  }, [step, countdown, onClose]);

  if (!isOpen || !method) return null;

  const handleCustomerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer.name || !customer.phone || !address.province || !address.district || !address.ward || !address.detail) {
      alert('Vui lòng điền đầy đủ thông tin giao hàng!');
      return;
    }
    setStep('info');
  };

  const handleFinish = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('success');
      const fullAddress = `${address.detail}, ${address.ward}, ${address.district}, ${address.province}`;
      onConfirm({ ...customer, address: fullAddress, addressDetails: address });
    }, 1500);
  };

  const isVinhLong = address.province === "Vĩnh Long";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-cyan-950/80 backdrop-blur-md">
      <div className="bg-white w-full max-w-lg rounded-[40px] shadow-2xl overflow-hidden animate-bounce-in relative max-h-[95vh] flex flex-col">
        {step !== 'success' && (
          <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-full z-10">
            <X className="w-6 h-6 text-slate-400" />
          </button>
        )}

        <div className="flex-1 overflow-y-auto scrollbar-hide">
          {step === 'customer' && (
            <div className="p-8">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-cyan-950">Thông tin giao hàng</h2>
                <p className="text-slate-500 text-sm mt-1">Vui lòng kiểm tra kỹ địa chỉ nhận đặc sản</p>
              </div>
              <form onSubmit={handleCustomerSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="relative"><User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-600" /><input type="text" placeholder="Họ tên" required className="w-full pl-9 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-sm" value={customer.name} onChange={e => setCustomer({...customer, name: e.target.value})} /></div>
                  <div className="relative"><Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-600" /><input type="tel" placeholder="SĐT" required className="w-full pl-9 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold text-sm" value={customer.phone} onChange={e => setCustomer({...customer, phone: e.target.value})} /></div>
                </div>

                <div className="space-y-3 bg-slate-50 p-6 rounded-3xl border border-slate-100">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-cyan-700" />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Địa chỉ nhận hàng</span>
                  </div>
                  
                  <div className="relative">
                    <select required className="w-full pl-4 pr-10 py-3 bg-white border border-slate-200 rounded-xl font-bold text-sm appearance-none" value={address.province} onChange={e => setAddress({...address, province: e.target.value})}>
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
                  <input type="text" placeholder="Số nhà, đường..." required className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl font-bold text-sm" value={address.detail} onChange={e => setAddress({...address, detail: e.target.value})} />
                </div>
                
                {/* Real-time shipping hint */}
                <div className={`p-4 rounded-2xl border flex items-center gap-3 transition-all ${currentShippingFee === 0 ? 'bg-emerald-50 border-emerald-100' : 'bg-amber-50 border-amber-100'}`}>
                   {currentShippingFee === 0 ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : <Truck className="w-5 h-5 text-amber-600" />}
                   <div className="flex-1">
                      <p className={`text-[10px] font-black uppercase tracking-widest ${currentShippingFee === 0 ? 'text-emerald-700' : 'text-amber-700'}`}>
                         Phí vận chuyển dự kiến
                      </p>
                      <p className={`text-sm font-bold ${currentShippingFee === 0 ? 'text-emerald-600' : 'text-amber-600'}`}>
                         {currentShippingFee === 0 ? 'MIỄN PHÍ' : formatPrice(currentShippingFee)}
                         {isVinhLong && currentShippingFee === 0 && ' (Ưu đãi đồng hương)'}
                      </p>
                   </div>
                </div>

                <button type="submit" className="w-full bg-cyan-700 text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl active:scale-95 transition-all">Tiếp tục xác nhận <ArrowRight className="w-5 h-5" /></button>
              </form>
            </div>
          )}

          {step === 'info' && (
            <div className="p-8">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-cyan-950">Xác nhận đơn hàng</h2>
                <div className="bg-cyan-50 p-4 rounded-2xl mt-4 space-y-1">
                   <div className="flex justify-between text-xs text-slate-500 font-bold uppercase">
                      <span>Tạm tính</span>
                      <span>{formatPrice(totalAmount)}</span>
                   </div>
                   <div className="flex justify-between text-xs font-bold uppercase">
                      <span className="text-slate-500">Phí vận chuyển</span>
                      <span className={currentShippingFee === 0 ? 'text-emerald-600' : 'text-slate-500'}>
                         {currentShippingFee === 0 ? 'Miễn phí' : formatPrice(currentShippingFee)}
                      </span>
                   </div>
                   <div className="flex justify-between text-lg font-black text-amber-600 pt-2 border-t border-cyan-100">
                      <span>TỔNG CỘNG</span>
                      <span>{formatPrice(totalAmount + currentShippingFee)}</span>
                   </div>
                </div>
              </div>

              <div className="bg-slate-50 rounded-3xl p-6 mb-8 border border-slate-100 space-y-4">
                 <div>
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Người nhận</p>
                    <p className="text-sm font-black text-cyan-900">{customer.name} - {customer.phone}</p>
                 </div>
                 <div>
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Địa chỉ giao hàng</p>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed">{address.detail}, {address.ward}, {address.district}, {address.province}</p>
                 </div>
                 <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <Clock className={`w-4 h-4 ${isVinhLong ? 'text-emerald-500' : 'text-amber-500'}`} />
                       <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Thời gian dự kiến</span>
                    </div>
                    <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase ${isVinhLong ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                       {isVinhLong ? 'Dưới 24h (Tận tâm Vĩnh Long)' : '2-4 ngày'}
                    </span>
                 </div>
              </div>

              <button onClick={() => method.id === 'cod' ? handleFinish() : setStep('qr')} disabled={loading} className="w-full bg-cyan-700 text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl active:scale-95 transition-all">
                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : (method.id === 'cod' ? 'Xác nhận đặt hàng' : 'Tiến hành quét mã')}
              </button>
            </div>
          )}

          {step === 'qr' && (
            <div className="p-8 text-center">
              <h2 className="text-2xl font-bold text-cyan-950 mb-6">Quét mã chuyển khoản</h2>
              <div className="bg-white p-4 rounded-3xl shadow-md border border-slate-100 inline-block mb-6">
                 <img src={method.qrImage} alt="QR" className="w-48 h-48" />
                 <div className="mt-4 text-left p-3 bg-slate-50 rounded-xl">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Số tài khoản</p>
                    <p className="text-sm font-black text-cyan-950 flex items-center justify-between">{method.accountNumber} <Copy className="w-3.5 h-3.5 text-slate-300" /></p>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Nội dung</p>
                    <p className="text-sm font-black text-cyan-950">BDM {customer.phone}</p>
                 </div>
              </div>
              <button onClick={handleFinish} className="w-full bg-cyan-700 text-white py-5 rounded-2xl font-bold shadow-xl active:scale-95 transition-all">Xác nhận đã chuyển khoản</button>
            </div>
          )}

          {step === 'success' && (
            <div className="p-12 text-center">
              <div className="relative mx-auto w-24 h-24 mb-8">
                <div className="absolute inset-0 bg-emerald-100 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600" />
                </div>
                <svg className="absolute inset-0 w-24 h-24 -rotate-90">
                  <circle cx="48" cy="48" r="45" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-emerald-500 transition-all duration-1000" style={{ strokeDasharray: '283', strokeDashoffset: `${283 - (283 * countdown) / 3}` }} />
                </svg>
              </div>
              
              <h2 className="text-3xl font-black text-cyan-950 mb-4 tracking-tight">Đặt hàng thành công!</h2>
              <p className="text-slate-500 mb-8 leading-relaxed">
                Đặc sản Biển Đồng sẽ sớm được giao tới {isVinhLong ? 'anh/chị đồng hương' : 'anh/chị'}. <br/> 
                Dự kiến: <span className="font-bold text-cyan-700">{isVinhLong ? 'Hỏa tốc < 24h' : '2-4 ngày'}</span>.
              </p>
              
              <div className="space-y-4">
                <button onClick={onClose} className="w-full bg-cyan-700 text-white py-5 rounded-2xl font-bold shadow-xl flex items-center justify-center gap-2"><Home className="w-5 h-5" /> Về trang chủ</button>
                <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest">Tự động chuyển hướng trong {countdown}s...</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
