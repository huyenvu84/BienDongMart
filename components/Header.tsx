
import React from 'react';
import { ShoppingCart, Search, User, Settings, Sparkles, Heart, LogOut, ClipboardList, UserCircle } from 'lucide-react';

interface HeaderProps {
  logoUrl: string;
  cartCount: number;
  cartTotal: number;
  favoriteCount: number;
  onOpenCart: () => void;
  onOpenAi: () => void;
  onOpenLogin: () => void;
  onOpenAdmin: () => void;
  onOpenFavorites: () => void;
  onOpenHistory: () => void;
  onOpenProfile: () => void;
  isLoggedIn: boolean;
  isAdmin: boolean;
  userName: string;
  onLogout: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  unreadOrdersCount: number;
}

export const Header: React.FC<HeaderProps> = ({ 
  logoUrl, cartCount, cartTotal, favoriteCount,
  onOpenCart, onOpenAi, onOpenLogin, onOpenAdmin, onOpenFavorites, onOpenHistory, onOpenProfile,
  isLoggedIn, isAdmin, userName, onLogout,
  searchQuery, setSearchQuery, unreadOrdersCount
}) => {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-lg border-b border-cyan-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-24 flex items-center justify-between gap-1 sm:gap-4">
        {/* Logo Section */}
        <div className="flex items-center gap-2 sm:gap-3 cursor-pointer shrink-0" onClick={() => window.location.reload()}>
          <img src={logoUrl} alt="Biển Đồng Mart" className="h-10 w-10 sm:h-14 sm:w-14 object-contain" />
          <div className="hidden sm:block">
            <span className="font-bold text-base sm:text-2xl text-cyan-900 block leading-tight">Biển Đồng</span>
            <span className="text-[8px] sm:text-[10px] font-black text-amber-600 uppercase tracking-widest">Mart</span>
          </div>
        </div>

        {/* Search Bar - Professional Styling */}
        <div className="flex-1 max-w-xs lg:max-w-md relative hidden md:block">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-700 w-4 h-4" />
          <input 
            type="text"
            placeholder="Tìm món ngon..."
            className="w-full pl-11 pr-4 py-3 bg-cyan-50/50 border border-cyan-100 rounded-2xl focus:ring-2 focus:ring-cyan-500 focus:bg-white outline-none text-sm font-medium transition-all shadow-inner"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Action Buttons - Optimized for Mobile */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          {/* AI Button - Compact on Mobile */}
          <button 
            onClick={onOpenAi} 
            className="flex items-center justify-center bg-cyan-700 text-white p-2.5 sm:px-5 sm:py-3 rounded-xl sm:rounded-2xl text-xs font-bold shadow-lg shadow-cyan-900/10 active:scale-95 transition-all hover:bg-cyan-800"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span className="hidden lg:inline ml-2 uppercase tracking-widest">Trợ lý AI</span>
          </button>
          
          {/* Favorites - Icon Only */}
          <button 
            onClick={onOpenFavorites} 
            className="hidden sm:flex p-2.5 sm:p-3 text-cyan-900 hover:bg-rose-50 rounded-xl relative transition-all border border-transparent hover:border-rose-100"
          >
            <Heart className={`w-5 h-5 ${favoriteCount > 0 ? 'fill-rose-500 text-rose-500' : 'text-slate-400'}`} />
            {favoriteCount > 0 && (
               <span className="absolute top-1 right-1 bg-rose-500 text-white text-[8px] h-4 w-4 rounded-full flex items-center justify-center font-black">{favoriteCount}</span>
            )}
          </button>

          {/* User Auth/Profile Actions */}
          {isLoggedIn ? (
            <div className="flex items-center bg-slate-100/70 p-1 rounded-2xl border border-slate-200 shadow-sm">
              {isAdmin ? (
                <button 
                  onClick={onOpenAdmin} 
                  className="p-2 sm:p-2.5 text-cyan-900 hover:bg-white rounded-xl relative transition-all"
                >
                  <Settings className="w-4 h-4 sm:w-5 sm:h-5" />
                  {unreadOrdersCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-[8px] h-4 w-4 rounded-full flex items-center justify-center border-2 border-white font-black">{unreadOrdersCount}</span>
                  )}
                </button>
              ) : (
                <div className="flex">
                  <button onClick={onOpenHistory} className="p-2 sm:p-2.5 text-cyan-900 hover:bg-white rounded-xl transition-all">
                    <ClipboardList className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                  <button onClick={onOpenProfile} className="p-2 sm:p-2.5 text-cyan-900 hover:bg-white rounded-xl transition-all">
                    <UserCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              )}
              <div className="w-px h-6 bg-slate-200 mx-1 hidden xs:block"></div>
              <button onClick={onLogout} className="p-2 sm:p-2.5 text-rose-500 hover:bg-white rounded-xl transition-all">
                <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          ) : (
            <button onClick={onOpenLogin} className="p-2.5 sm:p-3 text-cyan-900 bg-white hover:bg-cyan-50 border border-slate-200 rounded-xl sm:rounded-2xl transition-all shadow-sm">
              <User className="w-5 h-5" />
            </button>
          )}
          
          {/* Cart Button */}
          <button 
            onClick={onOpenCart} 
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 sm:py-3 bg-amber-500 text-cyan-950 rounded-xl sm:rounded-2xl shadow-lg shadow-amber-500/20 active:scale-95 transition-all hover:bg-amber-400"
          >
            <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-xs sm:text-sm font-black whitespace-nowrap">
              {cartCount > 0 ? `${cartTotal}k` : <span className="hidden xs:inline uppercase tracking-widest">Giỏ</span>}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
