
import React, { useState, useEffect } from 'react';
import { X, Minus, Plus, ShoppingBag, ArrowRight, CreditCard, Check, Truck, Scale, Info, Gift, Zap, Lock } from 'lucide-react';
import { CartItem, PaymentMethod, User } from '../types';
import { getEffectivePrice, formatPrice, calculateShippingFee } from '../utils';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  paymentMethods: PaymentMethod[];
  onStartCheckout: (method: PaymentMethod) => void;
  currentUser: User | null;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQuantity, 
  onRemove,
  paymentMethods,
  onStartCheckout,
  currentUser
}) => {
  const [selectedMethodId, setSelectedMethodId] = useState<string>('');

  const province = currentUser?.address?.province;
  const isVinhLong = province === "Vĩnh Long";
  
  const subtotal = items.reduce((acc, item) => acc + getEffectivePrice(item) * item.quantity, 0);
  const totalWeight = items.reduce((acc, item) => acc + (item.weight * item.quantity), 0);
  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);
  
  const shippingFee = calculateShippingFee(items, province);
  const isFreeShipping = shippingFee === 0;
  
  const weightGoal = isVinhLong ? 2 : 4;
  const weightProgress = Math.min((totalWeight / weightGoal) * 100, 100);
  const countProgress = Math.min((totalCount / 4) * 100, 100);
  const priceProgress = Math.min((subtotal / 1000) * 100, 100);
  
  const maxProgress = Math.max(weightProgress, countProgress, priceProgress);

  useEffect(() => {
    if (isOpen && !selectedMethodId) {
      const firstActive = paymentMethods.find(m => m.isActive);
      if (firstActive) setSelectedMethodId(firstActive.id);
    }
  }, [isOpen, paymentMethods, selectedMethodId]);

  if (!isOpen) return null;

  const handleCheckout = () => {
    if (!currentUser) {
      alert("Vui lòng đăng nhập để tiến hành thanh toán!");
      onClose(); // Đóng giỏ hàng để user thấy modal login
      return;
    }
    const method = paymentMethods.find(m => m.id === selectedMethodId);
    if (method) {
      onStartCheckout(method);
    } else {
      alert('Vui lòng chọn phương thức thanh toán!');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div 
        className="absolute inset-0 bg-cyan-950/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col transform transition-transform animate-slide-left">
        <div className="px-6 py-5 flex items-center justify-between border-b border-slate-50">
          <div className="flex items-center gap-3">
            <div className="bg-cyan-700 p-2 rounded-xl">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl font-black text-cyan-950">Giỏ hàng ({items.length})</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-6 h-6 text-slate-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center pb-20">
              <div className="w-20 h-20 bg-cyan-50 rounded-full flex items-center justify-center mb-6">
                <ShoppingBag className="w-8 h-8 text-cyan-200" />
              </div>
              <h3 className="text-lg font-bold text-cyan-950">Chưa có đặc sản nào</h3>
              <p className="text-slate-400 text-sm mt-2 max-w-[200px] mx-auto">Hãy khám phá các món ngon để thêm vào giỏ hàng bạn nhé!</p>
              <button 
                onClick={onClose}
                className="mt-8 bg-cyan-700 text-white px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl active:scale-95 transition-all"
              >
                Khám phá ngay
              </button>
            </div>
          ) : (
            <>
              {/* Shipping Progress */}
              <div className="bg-slate-50 p-5 rounded-[24px] border border-slate-100 space-y-3">
                 <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                       <Truck className={`w-4 h-4 ${isFreeShipping ? 'text-emerald-500' : 'text-slate-300'}`} />
                       Ưu đãi giao hàng
                    </span>
                    {isFreeShipping ? (
                       <span className="text-[10px] font-black text-emerald-600 uppercase flex items-center gap-1">
                          <Check className="w-3 h-3" /> Đã miễn phí
                       </span>
                    ) : (
                       <span className="text-[10px] font-black text-amber-600 uppercase flex items-center gap-1">
                         {isVinhLong && <Zap className="w-3 h-3 fill-amber-500" />} {isVinhLong ? 'Đồng hương Vĩnh Long' : 'Toàn quốc'}
                       </span>
                    )}
                 </div>
                 
                 <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div 
                       className={`h-full transition-all duration-1000 ${isFreeShipping ? 'bg-emerald-500' : 'bg-cyan-600'}`}
                       style={{ width: `${maxProgress}%` }}
                    ></div>
                 </div>

                 {!isFreeShipping && (
                    <p className="text-[9px] text-slate-400 font-bold leading-tight">
                       {isVinhLong ? (
                         <>Đồng hương mua thêm <strong>{(weightGoal - totalWeight).toFixed(1)}kg</strong> hoặc <strong>{4 - totalCount} món</strong> để hỏa tốc MIỄN PHÍ!</>
                       ) : (
                         <>Mua thêm <strong>{formatPrice(1000 - subtotal)}</strong> để được MIỄN PHÍ vận chuyển toàn quốc.</>
                       )}
                    </p>
                 )}
              </div>

              <div className="space-y-6">
                {items.map((item) => {
                  const effectivePrice = getEffectivePrice(item);
                  return (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 border border-slate-50 shadow-sm">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between py-1">
                        <div className="flex justify-between items-start gap-2">
                          <div>
                            <h4 className="font-bold text-cyan-950 text-sm leading-tight line-clamp-2">{item.name}</h4>
                            <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase tracking-tighter">{item.weight}kg</p>
                          </div>
                          <button onClick={() => onRemove(item.id)} className="text-slate-300 hover:text-rose-500 p-1 transition-colors"><X className="w-4 h-4" /></button>
                        </div>
                        
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center bg-slate-100 rounded-xl p-0.5 border border-slate-200">
                            <button onClick={() => onUpdateQuantity(item.id, -1)} className="p-1.5 hover:bg-white rounded-lg text-cyan-700 transition-all"><Minus className="w-3 h-3" /></button>
                            <span className="w-8 text-center text-xs font-black">{item.quantity}</span>
                            <button onClick={() => onUpdateQuantity(item.id, 1)} className="p-1.5 hover:bg-white rounded-lg text-cyan-700 transition-all"><Plus className="w-3 h-3" /></button>
                          </div>
                          <span className="font-black text-cyan-900 text-sm">{formatPrice(effectivePrice * item.quantity)}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Payment Methods Section */}
              <div className="space-y-4 pt-6 border-t border-slate-50">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest">Thanh toán</h4>
                  <span className="text-[8px] text-slate-300 font-black uppercase tracking-widest border border-slate-100 px-2 py-0.5 rounded-full">Secure</span>
                </div>
                
                <div className="grid grid-cols-1 gap-2">
                  {paymentMethods.filter(m => m.isActive).map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setSelectedMethodId(m.id)}
                      className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${
                        selectedMethodId === m.id 
                          ? 'border-amber-500 bg-amber-50/20' 
                          : 'border-slate-50 bg-white hover:border-slate-100'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                          selectedMethodId === m.id ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-400'
                        }`}>
                          {m.id === 'cod' ? <Truck className="w-4 h-4" /> : <CreditCard className="w-4 h-4" />}
                        </div>
                        <span className={`text-xs font-bold ${selectedMethodId === m.id ? 'text-cyan-950' : 'text-slate-600'}`}>{m.name}</span>
                      </div>
                      {selectedMethodId === m.id && <Check className="w-4 h-4 text-amber-600 stroke-[3px]" />}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-slate-100 bg-white/80 backdrop-blur-md">
            <div className="space-y-2 mb-6">
              <div className="flex items-center justify-between text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <span>Tạm tính ({totalCount} món)</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <span>Vận chuyển ({totalWeight.toFixed(1)}kg)</span>
                {isFreeShipping ? (
                  <span className="text-emerald-500 font-black">Miễn phí {isVinhLong && '(Đồng hương)'}</span>
                ) : (
                  <span>{formatPrice(shippingFee)}</span>
                )}
              </div>
              <div className="flex items-center justify-between pt-3">
                <span className="text-cyan-950 font-black text-lg uppercase tracking-tight">Tổng tiền</span>
                <span className="text-amber-600 font-black text-2xl">{formatPrice(subtotal + shippingFee)}</span>
              </div>
            </div>
            
            <button 
              onClick={handleCheckout}
              className={`w-full py-4 sm:py-5 rounded-[20px] sm:rounded-[24px] font-bold flex items-center justify-center gap-3 transition-all shadow-xl active:scale-95 group ${
                !currentUser ? 'bg-slate-200 text-slate-500 shadow-none' : 'bg-cyan-700 hover:bg-cyan-800 text-white shadow-cyan-900/10'
              }`}
            >
              {!currentUser ? (
                <><Lock className="w-5 h-5" /> Đăng nhập để thanh toán</>
              ) : (
                <>Đặt hàng ngay <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
