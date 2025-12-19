
import React from 'react';
import { ArrowLeft, ShoppingBag, Wind, Droplets, Sun, ShieldCheck, Heart, Anchor, Coffee } from 'lucide-react';
import { InfoContent, Product } from '../types';
import { ProductCard } from './ProductCard';

interface MarketingPageProps {
  onBackToShop: () => void;
  info: InfoContent;
  products: Product[];
  favorites: string[];
  isLoggedIn: boolean;
  onAddToCart: (p: Product) => void;
  onViewProductDetail: (p: Product) => void;
  onToggleFavorite: (id: string) => void;
}

export const MarketingPage: React.FC<MarketingPageProps> = ({ 
  onBackToShop, 
  info, 
  products, 
  favorites, 
  isLoggedIn,
  onAddToCart, 
  onViewProductDetail, 
  onToggleFavorite 
}) => {
  // Lọc các sản phẩm được đánh dấu để hiển thị ở trang Marketing
  const marketingProducts = products.filter(p => p.showInMarketing);
  const seaMarketing = marketingProducts.filter(p => p.category === 'Đặc sản biển');
  const fieldMarketing = marketingProducts.filter(p => p.category === 'Đặc sản đồng' || p.category === 'Khô các loại' || p.category === 'Mắm & Gia vị');

  return (
    <div className="bg-white min-h-screen font-['Quicksand'] overflow-x-hidden">
      {/* Sticky Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex items-center justify-between">
        <button 
          onClick={onBackToShop}
          className="flex items-center gap-2 text-cyan-900 font-black text-sm uppercase tracking-widest group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Quay lại Cửa hàng
        </button>
        <div className="flex items-center gap-2">
           <img src={info.logoUrl} className="w-10 h-10 object-contain" alt="Logo" />
           <span className="font-black text-cyan-950 uppercase tracking-tighter">Biển Đồng</span>
        </div>
        <button 
          onClick={onBackToShop}
          className="bg-cyan-700 text-white px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest shadow-lg shadow-cyan-100"
        >
          Mua sắm ngay
        </button>
      </nav>

      {/* Hero Story Section */}
      <section className="relative h-[80vh] flex items-center justify-center text-center px-6 pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src={info.promo.imageUrl} 
            className="w-full h-full object-cover"
            alt="Nature Background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-950/60 to-white"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl">
          <span className="text-white/80 text-sm font-black uppercase tracking-[0.5em] mb-4 block animate-fade-in">Câu chuyện của chúng tôi</span>
          <h1 className="text-6xl md:text-8xl font-black text-white mb-8 leading-[0.9] drop-shadow-2xl whitespace-pre-line">
            {info.promo.title}
          </h1>
          <p className="text-white/90 text-xl md:text-2xl font-medium italic max-w-2xl mx-auto leading-relaxed">
            "{info.promo.subtitle}"
          </p>
        </div>
      </section>

      {/* The Essence of Sea Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto space-y-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-50 rounded-full text-cyan-700 font-black text-[10px] uppercase tracking-widest">
              <Anchor className="w-4 h-4" /> Tinh hoa từ biển khơi
            </div>
            <h2 className="text-5xl font-black text-cyan-950 leading-tight whitespace-pre-line">{info.seaStory.title}</h2>
            <p className="text-slate-600 text-lg leading-relaxed font-medium">
              {info.seaStory.description}
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
               <div className="space-y-2">
                  <Sun className="w-6 h-6 text-amber-500" />
                  <h4 className="font-black text-cyan-950">Phơi nắng tự nhiên</h4>
                  <p className="text-xs text-slate-400 font-bold uppercase">Giữ trọn vi chất</p>
               </div>
               <div className="space-y-2">
                  <Wind className="w-6 h-6 text-cyan-400" />
                  <h4 className="font-black text-cyan-950">Gió biển Phan Thiết</h4>
                  <p className="text-xs text-slate-400 font-bold uppercase">Hương thơm đặc trưng</p>
               </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-cyan-100 rounded-[60px] -rotate-3"></div>
            <img 
              src={info.seaStory.image} 
              className="relative rounded-[60px] shadow-2xl w-full aspect-[4/5] object-cover rotate-3 hover:rotate-0 transition-transform duration-700"
              alt="Sea Product"
            />
          </div>
        </div>

        {/* Featured Sea Products */}
        {seaMarketing.length > 0 && (
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="h-0.5 flex-1 bg-slate-100"></div>
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-cyan-900">Sản phẩm tiêu biểu từ biển</h3>
              <div className="h-0.5 flex-1 bg-slate-100"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {seaMarketing.map(p => (
                <ProductCard 
                  key={p.id} 
                  product={p} 
                  isFavorite={favorites.includes(p.id)}
                  isLoggedIn={isLoggedIn}
                  onAddToCart={onAddToCart}
                  onViewDetail={onViewProductDetail}
                  onToggleFavorite={() => onToggleFavorite(p.id)}
                />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* The Flavor of Fields Section */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center flex-row-reverse">
            <div className="md:order-2 space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 rounded-full text-amber-700 font-black text-[10px] uppercase tracking-widest">
                <Coffee className="w-4 h-4" /> Đậm đà vị đất quê
              </div>
              <h2 className="text-5xl font-black text-amber-900 leading-tight whitespace-pre-line">{info.fieldStory.title}</h2>
              <p className="text-slate-600 text-lg leading-relaxed font-medium">
                {info.fieldStory.description}
              </p>
              <div className="flex gap-4 pt-4">
                 <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex-1 text-center">
                    <Droplets className="w-8 h-8 text-cyan-500 mx-auto mb-3" />
                    <span className="text-xs font-black text-cyan-950 uppercase">Phù sa màu mỡ</span>
                 </div>
                 <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex-1 text-center">
                    <ShieldCheck className="w-8 h-8 text-emerald-500 mx-auto mb-3" />
                    <span className="text-xs font-black text-cyan-950 uppercase">Canh tác sạch</span>
                 </div>
              </div>
            </div>
            <div className="md:order-1 relative">
              <div className="absolute -inset-4 bg-amber-100 rounded-[60px] rotate-3"></div>
              <img 
                src={info.fieldStory.image} 
                className="relative rounded-[60px] shadow-2xl w-full aspect-[4/5] object-cover -rotate-3 hover:rotate-0 transition-transform duration-700"
                alt="Field Product"
              />
            </div>
          </div>

          {/* Featured Field Products */}
          {fieldMarketing.length > 0 && (
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="h-0.5 flex-1 bg-slate-200"></div>
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-amber-900">Tinh hoa từ đồng ruộng</h3>
                <div className="h-0.5 flex-1 bg-slate-200"></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {fieldMarketing.map(p => (
                  <ProductCard 
                    key={p.id} 
                    product={p} 
                    isFavorite={favorites.includes(p.id)}
                    isLoggedIn={isLoggedIn}
                    onAddToCart={onAddToCart}
                    onViewDetail={onViewProductDetail}
                    onToggleFavorite={() => onToggleFavorite(p.id)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Commitments Section */}
      <section className="py-32 px-6 text-center max-w-4xl mx-auto">
        <Heart className="w-12 h-12 text-rose-500 mx-auto mb-6 animate-pulse" />
        <h2 className="text-4xl font-black text-cyan-950 mb-8">Lời cam kết từ Biển Đồng Mart</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
          <div className="space-y-3">
             <h4 className="font-black text-lg text-cyan-900 tracking-tight">Thật 100%</h4>
             <p className="text-sm text-slate-500 font-medium">Nói không với hàng kém chất lượng, hàng pha trộn.</p>
          </div>
          <div className="space-y-3">
             <h4 className="font-black text-lg text-cyan-900 tracking-tight">Sạch 100%</h4>
             <p className="text-sm text-slate-500 font-medium">Quy trình phơi sấy đảm bảo vệ sinh ATTP tuyệt đối.</p>
          </div>
          <div className="space-y-3">
             <h4 className="font-black text-lg text-cyan-900 tracking-tight">Tình 100%</h4>
             <p className="text-sm text-slate-500 font-medium">Phục vụ khách hàng bằng cái tâm của người nhà quê.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-cyan-900 text-white text-center rounded-t-[60px]">
        <h2 className="text-4xl md:text-6xl font-black mb-8">Sẵn sàng trải nghiệm?</h2>
        <p className="text-cyan-100 text-lg mb-12 max-w-xl mx-auto">Đặc sản ngon nhất mùa này đã sẵn sàng lên kệ phục vụ gia đình bạn.</p>
        <button 
          onClick={onBackToShop}
          className="bg-amber-500 text-cyan-950 px-12 py-6 rounded-[32px] font-black uppercase text-sm tracking-widest shadow-2xl shadow-amber-900/40 flex items-center gap-4 mx-auto hover:scale-105 transition-transform active:scale-95"
        >
          Trở lại Cửa hàng <ShoppingBag className="w-5 h-5" />
        </button>
      </section>

      <footer className="bg-cyan-950 text-white/40 py-12 text-center text-xs font-black uppercase tracking-widest">
        © 2024 Biển Đồng Mart - Ngọt từ Biển, Đậm từ Đồng
      </footer>
    </div>
  );
};
