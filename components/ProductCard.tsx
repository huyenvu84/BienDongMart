
import React, { useState } from 'react';
import { Star, Plus, Check, Heart, Zap, Scale, ShoppingCart, Lock } from 'lucide-react';
import { Product } from '../types';
import { getEffectivePrice, formatPrice, calculateDiscountPercent } from '../utils';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  isAdmin?: boolean;
  isLoggedIn?: boolean;
  onAddToCart: (p: Product) => void;
  onViewDetail: (p: Product) => void;
  onToggleFavorite: () => void;
  onEditPromo?: (p: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  isFavorite, 
  isAdmin,
  isLoggedIn,
  onAddToCart, 
  onViewDetail, 
  onToggleFavorite,
  onEditPromo
}) => {
  const [isAdding, setIsAdding] = useState(false);

  const displayPrice = getEffectivePrice(product);
  const hasPromo = displayPrice < product.price;
  const discountPercent = calculateDiscountPercent(product.price, product.promoPrice, product.promoPercent);
  const isOutOfStock = product.stock <= 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isOutOfStock) return;
    
    // Logic chặn khách vãng lai đã được xử lý ở App.tsx thông qua callback onAddToCart
    if (!isLoggedIn) {
      onAddToCart(product);
      return;
    }

    if (isAdding) return;
    setIsAdding(true);
    onAddToCart(product);
    setTimeout(() => setIsAdding(false), 1200);
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite();
  };

  const handleQuickPromo = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onEditPromo) onEditPromo(product);
  };

  return (
    <div 
      onClick={() => onViewDetail(product)}
      className="group bg-white rounded-[20px] sm:rounded-[32px] border border-cyan-50 overflow-hidden hover:shadow-2xl hover:shadow-cyan-900/10 hover:-translate-y-1 transition-all duration-300 relative cursor-pointer flex flex-col h-full"
    >
      <div className="relative aspect-square overflow-hidden bg-slate-50">
        <img 
          src={product.image} 
          alt={product.name}
          className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${isOutOfStock ? 'grayscale opacity-60' : ''}`}
          loading="lazy"
        />
        
        {isAdmin && (
          <button 
            onClick={handleQuickPromo}
            className="absolute top-2 left-2 z-20 p-2 bg-cyan-800/90 text-white rounded-xl shadow-xl hover:bg-cyan-700 transition-all active:scale-90"
          >
            <Zap className={`w-3.5 h-3.5 ${hasPromo ? 'text-amber-400 fill-amber-400' : ''}`} />
          </button>
        )}

        <button 
          onClick={handleToggleFavorite}
          className={`absolute top-2 right-2 z-10 p-2 rounded-xl backdrop-blur-md border transition-all duration-300 ${
            isFavorite 
              ? 'bg-rose-500 text-white border-rose-500' 
              : 'bg-white/90 text-slate-400 border-white/20 hover:text-rose-500'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-white' : ''}`} />
        </button>

        {hasPromo && !isOutOfStock && (
          <div className="absolute bottom-2 left-2 z-10 bg-amber-500 text-cyan-950 px-2 py-0.5 rounded-lg font-black text-[9px] uppercase flex items-center gap-1 shadow-lg">
            -{discountPercent}%
          </div>
        )}

        {isOutOfStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
             <span className="bg-slate-900/80 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Hết hàng</span>
          </div>
        )}

        <div className="absolute bottom-2 right-2 z-10 bg-white/90 backdrop-blur-sm px-1.5 py-0.5 rounded-lg shadow-sm border border-slate-100 pointer-events-none">
           <span className="text-[9px] font-black text-cyan-950 uppercase">{product.weight}kg</span>
        </div>
      </div>
      
      <div className="p-3 sm:p-5 flex flex-col flex-1">
        <h3 className="font-bold text-cyan-950 text-xs sm:text-base mb-1 line-clamp-2 group-hover:text-cyan-700 transition-colors h-8 sm:h-12">
          {product.name}
        </h3>
        
        <div className="flex items-center gap-0.5 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={`w-2.5 h-2.5 ${i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200'}`} />
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between pt-2 border-t border-slate-50 gap-2">
          <div className="flex flex-col">
            <span className="text-sm sm:text-lg font-black text-amber-600 tracking-tight">{formatPrice(displayPrice)}</span>
            {hasPromo && (
              <span className="text-[9px] text-slate-300 font-bold line-through">{product.price}k</span>
            )}
          </div>
          
          <button 
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`px-3 sm:px-4 h-8 sm:h-10 rounded-xl flex items-center justify-center transition-all active:scale-90 shadow-sm border-b-2 ${
              isOutOfStock ? 'bg-slate-100 text-slate-300 border-slate-200' :
              !isLoggedIn ? 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100' :
              isAdding ? 'bg-emerald-500 text-white border-emerald-600' : 'bg-cyan-700 text-white border-cyan-800 hover:bg-cyan-800'
            }`}
          >
            <span className="text-[9px] sm:text-[11px] font-black uppercase tracking-wider whitespace-nowrap">
               {isOutOfStock ? 'Hết hàng' : isAdding ? 'Đã thêm' : 'Chọn mua'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
