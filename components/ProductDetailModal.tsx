
import React from 'react';
import { X, Star, ShoppingCart, ShieldCheck, Truck, Package, Heart, Zap, Scale, Lock } from 'lucide-react';
import { Product } from '../types';
import { getEffectivePrice, formatPrice, calculateDiscountPercent } from '../utils';

interface ProductDetailModalProps {
  product: Product | null;
  isFavorite: boolean;
  isLoggedIn?: boolean;
  onClose: () => void;
  onAddToCart: (p: Product) => void;
  onToggleFavorite: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ 
  product, isFavorite, isLoggedIn, onClose, onAddToCart, onToggleFavorite
}) => {
  if (!product) return null;

  const displayPrice = getEffectivePrice(product);
  const hasPromo = displayPrice < product.price;
  const discountPercent = calculateDiscountPercent(product.price, product.promoPrice, product.promoPercent);

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-cyan-950/80 backdrop-blur-md">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative w-full max-w-4xl bg-white rounded-[40px] shadow-2xl overflow-hidden animate-bounce-in flex flex-col md:flex-row max-h-[90vh]">
        <button onClick={onClose} className="absolute top-6 right-6 p-3 bg-white/80 backdrop-blur-md hover:bg-white rounded-full z-10 shadow-lg border border-slate-100">
          <X className="w-6 h-6 text-slate-400" />
        </button>

        <div className="md:w-1/2 bg-cyan-50 relative h-64 md:h-auto overflow-hidden">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          <div className="absolute bottom-6 left-6 flex flex-wrap gap-2">
            <span className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest text-cyan-800 shadow-sm border border-white/20">
              {product.category}
            </span>
            <span className="bg-indigo-600 text-white px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg flex items-center gap-2">
              <Scale className="w-3 h-3" /> {product.weight} Kg
            </span>
            {hasPromo && (
              <span className="bg-amber-500 text-cyan-950 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg flex items-center gap-1">
                <Zap className="w-3 h-3 fill-cyan-950" /> Siêu Ưu Đãi
              </span>
            )}
          </div>
        </div>

        <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto bg-white flex flex-col">
          <div className="mb-8">
            <h2 className="text-3xl font-black text-cyan-950 leading-tight mb-2">{product.name}</h2>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200'}`} />
                ))}
              </div>
              <span className="text-sm font-bold text-slate-400">({product.reviews} đánh giá)</span>
            </div>
          </div>

          <div className="flex items-center justify-between mb-8 bg-cyan-50/50 p-6 rounded-3xl border border-cyan-100 relative overflow-hidden">
            {hasPromo && <div className="absolute top-0 right-0 bg-amber-500 text-cyan-950 px-3 py-1 text-[8px] font-black uppercase tracking-tighter rounded-bl-xl">-{discountPercent}%</div>}
            <div>
              <p className="text-[10px] text-cyan-900/50 font-black uppercase tracking-widest mb-1">Giá đặc sản / {product.weight}kg</p>
              <div className="flex items-baseline gap-3">
                <p className="text-4xl font-black text-amber-600 tracking-tighter">{formatPrice(displayPrice)}</p>
                {hasPromo && (
                  <p className="text-lg font-bold text-slate-300 line-through italic">{product.price}k</p>
                )}
              </div>
            </div>
          </div>

          <div className="flex-1 space-y-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-cyan-700" />
                <h4 className="font-black text-cyan-950 uppercase text-xs tracking-widest">Chi tiết sản phẩm</h4>
              </div>
              <div className="text-slate-600 text-sm leading-relaxed whitespace-pre-line font-medium border-l-4 border-cyan-100 pl-4 italic">
                {product.detailedDescription}
              </div>
            </div>
            
            {!isLoggedIn && (
               <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 flex items-center gap-3 animate-pulse">
                  <Lock className="w-5 h-5 text-amber-600" />
                  <p className="text-[11px] text-amber-700 font-bold uppercase tracking-wide">
                     Mời mình đăng nhập để bắt đầu trải nghiệm đặc sản nhen!
                  </p>
               </div>
            )}

            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
               <div className="flex items-center gap-2 text-emerald-700 mb-1">
                  <Truck className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Chính sách vận chuyển</span>
               </div>
               <p className="text-[11px] text-emerald-600 font-bold leading-tight">
                  Miễn phí giao hàng khi mua từ 2kg trở lên hoặc từ 4 gói đặc sản bất kỳ!
               </p>
            </div>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={() => onAddToCart(product)}
              disabled={product.stock <= 0}
              className={`flex-1 py-5 rounded-[24px] font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 transition-all shadow-xl active:scale-95 disabled:bg-slate-300 border-b-4 ${
                !isLoggedIn ? 'bg-amber-100 text-amber-700 border-amber-200' : 'bg-cyan-700 hover:bg-cyan-800 text-white border-cyan-900'
              }`}
            >
              {isLoggedIn ? <ShoppingCart className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
              Chọn mua
            </button>
            <button 
              onClick={onToggleFavorite}
              className={`p-5 rounded-[24px] transition-all shadow-md active:scale-90 ${
                isFavorite ? 'bg-rose-500 text-white shadow-rose-200' : 'bg-rose-50 text-rose-600 hover:bg-rose-100'
              }`}
            >
              <Heart className={`w-6 h-6 ${isFavorite ? 'fill-white' : ''}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
