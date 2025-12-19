
import React, { useState, useEffect } from 'react';
import { X, Zap, Percent, Wallet, Save, Trash2 } from 'lucide-react';
import { Product } from '../types';

interface QuickPromoModalProps {
  product: Product | null;
  onClose: () => void;
  onSave: (product: Product) => void;
}

export const QuickPromoModal: React.FC<QuickPromoModalProps> = ({ product, onClose, onSave }) => {
  const [promoPrice, setPromoPrice] = useState<string>('');
  const [promoPercent, setPromoPercent] = useState<string>('');

  useEffect(() => {
    if (product) {
      setPromoPrice(product.promoPrice ? product.promoPrice.toString() : '');
      setPromoPercent(product.promoPercent ? product.promoPercent.toString() : '');
    }
  }, [product]);

  if (!product) return null;

  const handleSave = () => {
    const updated: Product = {
      ...product,
      promoPrice: promoPrice && !isNaN(Number(promoPrice)) ? Number(promoPrice) : undefined,
      promoPercent: promoPercent && !isNaN(Number(promoPercent)) ? Number(promoPercent) : undefined,
    };
    onSave(updated);
  };

  const handleClear = () => {
    const updated: Product = {
      ...product,
      promoPrice: undefined,
      promoPercent: undefined,
    };
    onSave(updated);
  };

  const updateByPercent = (pct: string) => {
    setPromoPercent(pct);
    if (pct !== '' && !isNaN(Number(pct))) {
      const calculated = Math.round(product.price * (1 - Number(pct) / 100));
      setPromoPrice(calculated.toString());
    } else {
      setPromoPrice('');
    }
  };

  const updateByPrice = (price: string) => {
    setPromoPrice(price);
    if (price !== '' && !isNaN(Number(price))) {
      const calculatedPct = Math.round((1 - Number(price) / product.price) * 100);
      setPromoPercent(calculatedPct.toString());
    } else {
      setPromoPercent('');
    }
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-cyan-950/80 backdrop-blur-md">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white rounded-[40px] shadow-2xl overflow-hidden animate-bounce-in p-8 border border-white/20">
        <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-full transition-colors">
          <X className="w-6 h-6 text-slate-300" />
        </button>

        <div className="flex items-center gap-4 mb-8">
          <div className="bg-amber-100 p-3 rounded-2xl">
            <Zap className="w-6 h-6 text-amber-600 fill-amber-600" />
          </div>
          <div>
            <h3 className="text-xl font-black text-cyan-950 leading-tight">Thiết lập Khuyến mãi</h3>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{product.name}</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-4 bg-cyan-50 rounded-3xl border border-cyan-100 flex justify-between items-center">
            <span className="text-xs font-black text-cyan-800 uppercase tracking-widest">Giá gốc hiện tại</span>
            <span className="text-lg font-black text-cyan-950">{product.price.toLocaleString('vi-VN')}k</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-1">
                <Percent className="w-3 h-3" /> Giảm giá (%)
              </label>
              <input 
                type="number"
                placeholder="Ví dụ: 15"
                value={promoPercent}
                onChange={(e) => updateByPercent(e.target.value)}
                className="w-full p-4 bg-slate-50 border-2 border-transparent focus:border-amber-400 focus:bg-white rounded-2xl font-black text-amber-600 outline-none transition-all shadow-inner"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-1">
                <Wallet className="w-3 h-3" /> Giá mới (k)
              </label>
              <input 
                type="number"
                placeholder="Ví dụ: 380"
                value={promoPrice}
                onChange={(e) => updateByPrice(e.target.value)}
                className="w-full p-4 bg-slate-50 border-2 border-transparent focus:border-amber-400 focus:bg-white rounded-2xl font-black text-amber-600 outline-none transition-all shadow-inner"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button 
              onClick={handleClear}
              className="px-6 py-5 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-2xl transition-all active:scale-95 flex items-center justify-center group border border-rose-100"
              title="Xóa khuyến mãi"
            >
              <Trash2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </button>
            <button 
              onClick={handleSave}
              className="flex-1 bg-cyan-700 hover:bg-cyan-800 text-white py-5 rounded-2xl font-black text-sm uppercase tracking-[0.1em] shadow-xl shadow-cyan-900/20 active:scale-95 transition-all flex items-center justify-center gap-3"
            >
              <Save className="w-5 h-5" /> Lưu Thay Đổi
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
