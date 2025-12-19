
import React, { useState, useMemo, useEffect } from 'react';
import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { AiAssistant } from './components/AiAssistant';
import { LoginModal } from './components/LoginModal';
import { SignUpModal } from './components/SignUpModal';
import { AdminPanel } from './components/AdminPanel';
import { PaymentModal } from './components/PaymentModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { UserOrdersModal } from './components/UserOrdersModal';
import { UserProfileModal } from './components/UserProfileModal';
import { MarketingPage } from './components/MarketingPage';
import { QuickPromoModal } from './components/QuickPromoModal';
import { InfoModal } from './components/InfoModal';
import { INITIAL_PRODUCTS, DEFAULT_CATEGORIES, DEFAULT_PAYMENT_METHODS } from './constants';
import { Product, CartItem, InfoContent, PaymentMethod, Order, User, UserAddress } from './types';
import { getEffectivePrice, calculateShippingFee } from './utils';
import { Zap, Heart, ChevronRight, Facebook, Instagram, Youtube, Mail, Phone, MapPin, CheckCircle2, AlertCircle } from 'lucide-react';

const DEFAULT_INFO: InfoContent = {
  logoUrl: "https://r.jina.ai/i/697924e2be8646b987b5a5937a095033",
  promo: {
    title: "Ngọt từ Biển\nĐậm từ Đồng",
    subtitle: "Biển Đồng Mart mang trọn hương vị tinh hoa từ đất mẹ đến bàn ăn gia đình bạn.",
    imageUrl: "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?auto=format&fit=crop&q=80&w=2000",
    badgeText: "Ưu đãi Khai Trương",
    buttonText: "Khám phá ngay"
  },
  seaStory: {
    title: "Món quà từ Đại Dương xanh",
    description: "Tại Biển Đồng Mart, mỗi con mực ống, mỗi chú tôm đất đều được ngư dân tuyển chọn ngay trên mạn thuyền. Chúng tôi tin rằng, chỉ có sự tươi nguyên của biển cả mới tạo nên được độ ngọt thanh tao mà không loại gia vị nào thay thế được.",
    image: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?auto=format&fit=crop&q=80&w=800"
  },
  fieldStory: {
    title: "Hương thơm Đồng Nội vàng",
    description: "Lúa ST25 ngon nhất thế giới, cá lóc đồng vùng Bảy Núi, hay mắm cá linh mùa nước nổi... Tất cả đều mang trong mình hơi thở của đất, của phù sa sông Tiền, sông Hậu và sự cần cù của người nông dân Việt.",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=800"
  },
  contact: {
    description: 'Biển Đồng Mart tự hào mang đến hương vị truyền thống từ biển cả và đồng ruộng Việt Nam, phục vụ hàng triệu bữa ăn gia đình Việt.',
    phone: '0916 767 951',
    email: 'lienhe@biendongmart.vn',
    address: 'Số 123, Đường Đặc Sản, Miền Tây Việt Nam',
    facebook: 'https://facebook.com/biendongmart',
    instagram: 'https://instagram.com/biendongmart',
    youtube: 'https://youtube.com/biendongmart',
    copyright: '© 2024 Biển Đồng Mart - Ngọt từ Biển, Đậm từ Đồng. Bảo lưu mọi quyền.'
  },
  shipping: {
    content: '1. MIỄN PHÍ VẬN CHUYỂN TOÀN QUỐC: Cho đơn từ 1 TRIỆU ĐỒNG, hoặc từ 4 SẢN PHẨM, hoặc từ 4KG.\n2. ƯU ĐÃI ĐỒNG HƯƠNG VĨNH LONG: Miễn phí chỉ từ 2KG (hoặc 4 sản phẩm).\n3. THỜI GIAN GIAO HÀNG: Vĩnh Long hỏa tốc < 24h, tỉnh khác 2-4 ngày.\n4. Phí vận chuyển tiêu chuẩn khác: 30k.'
  },
  terms: {
    content: 'Chào mừng quý khách đến với Biển Đồng Mart. Khi mua hàng tại đây, quý khách đồng ý tuân thủ các điều khoản: \n1. Giá sản phẩm là giá niêm yết (k).\n2. Chúng tôi hỗ trợ đổi trả trong vòng 24h nếu sản phẩm lỗi do nhà sản xuất.'
  },
  privacy: {
    content: 'Chúng tôi cam kết bảo mật thông tin khách hàng tuyệt đối. Thông tin SĐT và địa chỉ chỉ dùng cho mục đích giao hàng và chăm sổ khách hàng.'
  },
  faq: [
    { q: 'Khô biển có đảm bảo an toàn thực phẩm không?', a: 'Tất cả sản phẩm tại Biển Đồng Mart đều có chứng nhận ATVSTP.' }
  ],
  newsletter: {
    title: 'Nhận Tin Ưu Đãi Từ Biển Đồng',
    description: 'Đăng ký để nhận thông tin về các đợt hàng đặc sản mới.',
    placeholder: 'Nhập email của bạn...'
  },
  paymentMethods: DEFAULT_PAYMENT_METHODS
};

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'marketing'>('home');
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('biendong_products');
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch { return INITIAL_PRODUCTS; }
  });

  const [categories, setCategories] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('biendong_categories');
      return saved ? JSON.parse(saved) : DEFAULT_CATEGORIES;
    } catch { return DEFAULT_CATEGORIES; }
  });

  const [infoContent, setInfoContent] = useState<InfoContent>(() => {
    try {
      const saved = localStorage.getItem('biendong_info');
      return saved ? { ...DEFAULT_INFO, ...JSON.parse(saved) } : DEFAULT_INFO;
    } catch { return DEFAULT_INFO; }
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('biendong_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('biendong_orders');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [registeredUsers, setRegisteredUsers] = useState<User[]>(() => {
    try {
      const saved = localStorage.getItem('biendong_users');
      return saved ? JSON.parse(saved) : [{ phone: '0000000000', name: 'Quản trị viên', role: 'admin', password: 'admin123' }];
    } catch { return []; }
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('biendong_current_user');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });

  const [notification, setNotification] = useState<{msg: string, type: 'success' | 'error'} | null>(null);
  const showNotify = (msg: string, type: 'success' | 'error' = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [isUserOrdersOpen, setIsUserOrdersOpen] = useState(false);
  const [isUserProfileOpen, setIsUserProfileOpen] = useState(false);
  const [editingPromoProduct, setEditingPromoProduct] = useState<Product | null>(null);
  const [activePaymentMethod, setActivePaymentMethod] = useState<PaymentMethod | null>(null);
  const [selectedProductDetail, setSelectedProductDetail] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tất cả');
  const [activeInfoModal, setActiveInfoModal] = useState<'contact' | 'shipping' | 'faq' | 'terms' | 'privacy' | null>(null);

  useEffect(() => {
    localStorage.setItem('biendong_products', JSON.stringify(products));
    localStorage.setItem('biendong_categories', JSON.stringify(categories));
    localStorage.setItem('biendong_info', JSON.stringify(infoContent));
    localStorage.setItem('biendong_favorites', JSON.stringify(favorites));
    localStorage.setItem('biendong_orders', JSON.stringify(orders));
    localStorage.setItem('biendong_users', JSON.stringify(registeredUsers));
    localStorage.setItem('biendong_current_user', JSON.stringify(currentUser));
  }, [products, categories, infoContent, favorites, orders, registeredUsers, currentUser]);

  const addToCart = (product: Product) => {
    if (!currentUser) {
      showNotify("Dạ, vui lòng đăng nhập để em lên đơn đặc sản cho mình nhen!", "error");
      setIsLoginOpen(true);
      return;
    }
    if (product.stock <= 0) {
      showNotify("Dạ, sản phẩm hiện đang tạm hết hàng, mong mình thông cảm!", "error");
      return;
    }
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    showNotify(`Đã thêm ${product.name} vào giỏ hàng!`);
    setIsCartOpen(true);
  };

  const handleUpdateProduct = (updated: Product) => {
    setProducts(prev => {
      const exists = prev.find(p => p.id === updated.id);
      if (exists) {
        return prev.map(p => p.id === updated.id ? updated : p);
      } else {
        return [updated, ...prev];
      }
    });
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setIsLoginOpen(false);
    showNotify(`Chào mừng ${user.name} quay trở lại!`);
  };

  const handleSignUpSuccess = (newUser: User) => {
    setRegisteredUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    showNotify("Đăng ký thành công! Chào mừng mình gia nhập gia đình Biển Đồng.");
  };

  const handleAddUserByAdmin = (newUser: User) => {
    setRegisteredUsers(prev => [...prev, newUser]);
    showNotify(`Đã thêm thành viên ${newUser.name} vào hệ thống.`);
  };

  const handlePaymentConfirm = (customerData: { name: string, phone: string, address: string, addressDetails: UserAddress }) => {
    const shippingFee = calculateShippingFee(cart, customerData.addressDetails.province);
    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      date: new Date().toLocaleString('vi-VN'),
      items: [...cart],
      total: cartTotal + shippingFee,
      shippingFee: shippingFee,
      paymentMethod: activePaymentMethod?.name || '',
      status: 'pending',
      shippingStatus: 'pending',
      paymentStatus: 'pending',
      customerName: customerData.name,
      customerPhone: customerData.phone,
      customerAddress: customerData.address,
      addressDetails: customerData.addressDetails,
      isRead: false
    };
    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    showNotify("Đơn hàng của mình đã được ghi nhận. Em sẽ liên hệ sớm nhất ạ!");
  };

  const handleUpdateProfile = (updatedUser: User) => {
    setRegisteredUsers(prev => prev.map(u => u.phone === updatedUser.phone ? updatedUser : u));
    if (currentUser?.phone === updatedUser.phone) {
      setCurrentUser(updatedUser);
    }
    showNotify("Cập nhật thông tin thành công!");
  };

  const handleDeleteUser = (phone: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa thành viên này không?')) {
      setRegisteredUsers(prev => prev.filter(u => u.phone !== phone));
      if (currentUser?.phone === phone) {
        setCurrentUser(null);
      }
      showNotify("Đã xóa thành viên khỏi hệ thống.");
    }
  };

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      if (selectedCategory === 'Yêu thích') return matchesSearch && favorites.includes(p.id);
      if (selectedCategory === 'Khuyến mãi') {
        const hasPromo = p.promoPrice || (p.promoPercent && p.promoPercent > 0);
        return matchesSearch && hasPromo;
      }
      const matchesCategory = selectedCategory === 'Tất cả' || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory, products, favorites]);

  const cartTotal = useMemo(() => 
    cart.reduce((acc, item) => acc + getEffectivePrice(item) * item.quantity, 0),
  [cart]);

  const categoryFilters = useMemo(() => {
    return [...categories, 'Khuyến mãi', 'Yêu thích'];
  }, [categories]);

  if (view === 'marketing') {
    return (
      <MarketingPage 
        onBackToShop={() => setView('home')} 
        info={infoContent} 
        products={products}
        favorites={favorites}
        onAddToCart={addToCart}
        onViewProductDetail={setSelectedProductDetail}
        onToggleFavorite={(id) => setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id])}
        isLoggedIn={!!currentUser}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white overflow-x-hidden relative">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-24 right-6 z-[200] animate-slide-in-right">
          <div className={`flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl glass border-l-4 ${notification.type === 'success' ? 'border-emerald-500' : 'border-rose-500'}`}>
            {notification.type === 'success' ? <CheckCircle2 className="text-emerald-500" /> : <AlertCircle className="text-rose-500" />}
            <span className="font-bold text-cyan-950 text-sm">{notification.msg}</span>
          </div>
        </div>
      )}

      <Header 
        logoUrl={infoContent.logoUrl}
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        cartTotal={cartTotal}
        favoriteCount={favorites.length}
        onOpenCart={() => setIsCartOpen(true)} 
        onOpenAi={() => setIsAiOpen(true)}
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenAdmin={() => currentUser?.role === 'admin' && setIsAdminPanelOpen(true)}
        onOpenFavorites={() => setSelectedCategory('Yêu thích')}
        onOpenHistory={() => setIsUserOrdersOpen(true)}
        onOpenProfile={() => setIsUserProfileOpen(true)}
        isLoggedIn={!!currentUser}
        isAdmin={currentUser?.role === 'admin'}
        userName={currentUser?.name || ''}
        onLogout={() => { setCurrentUser(null); showNotify("Đã đăng xuất tài khoản."); }}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        unreadOrdersCount={orders.filter(o => !o.isRead).length}
      />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-8 w-full animate-fade-in">
        {/* Banner Section */}
        <section className="relative h-60 sm:h-[400px] rounded-[32px] sm:rounded-[48px] overflow-hidden mb-8 sm:mb-12 shadow-2xl group cursor-pointer" onClick={() => setView('marketing')}>
          <img src={infoContent.promo.imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-950/90 via-cyan-950/40 to-transparent flex items-center p-6 sm:p-16">
            <div className="max-w-xl space-y-3 sm:space-y-6">
              <span className="bg-amber-500 text-cyan-950 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full text-[9px] sm:text-[10px] font-black uppercase tracking-widest flex items-center gap-2 w-fit">
                <Zap className="w-3 h-3 sm:w-4 h-4" /> {infoContent.promo.badgeText}
              </span>
              <h2 className="text-3xl sm:text-6xl font-black text-white leading-tight whitespace-pre-line">{infoContent.promo.title}</h2>
              <p className="text-cyan-100 text-xs sm:text-lg font-medium opacity-90 line-clamp-2 sm:line-clamp-none">{infoContent.promo.subtitle}</p>
              <button className="bg-white text-cyan-950 px-6 py-3 sm:px-10 sm:py-4 rounded-xl sm:rounded-2xl font-black text-[10px] sm:text-sm uppercase tracking-widest shadow-xl flex items-center gap-2 sm:gap-3 active:scale-95 transition-all">
                {infoContent.promo.buttonText} <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </section>

        {/* Category Filters */}
        <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-6 sm:pb-8 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
          {categoryFilters.map(cat => (
            <button 
              key={cat} 
              onClick={() => setSelectedCategory(cat)} 
              className={`px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl text-[10px] sm:text-sm font-bold border-2 transition-all whitespace-nowrap flex items-center gap-2 ${
                selectedCategory === cat 
                  ? 'bg-cyan-700 text-white border-cyan-700 shadow-lg shadow-cyan-900/10' 
                  : 'bg-white text-cyan-900 border-slate-100 hover:border-cyan-100'
              }`}
            >
              {cat === 'Khuyến mãi' && <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500" />}
              {cat === 'Yêu thích' && <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-500" />}
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-8 mb-12">
          {filteredProducts.map(p => (
            <ProductCard 
              key={p.id} 
              product={p} 
              isFavorite={favorites.includes(p.id)}
              isAdmin={currentUser?.role === 'admin'}
              isLoggedIn={!!currentUser}
              onAddToCart={addToCart}
              onViewDetail={setSelectedProductDetail}
              onToggleFavorite={() => setFavorites(prev => prev.includes(p.id) ? prev.filter(f => f !== p.id) : [...prev, p.id])}
              onEditPromo={(prod) => setEditingPromoProduct(prod)}
            />
          ))}
        </div>
      </main>

      {/* Footer Section */}
      <footer className="bg-cyan-950 text-white pt-16 sm:pt-24 pb-12 mt-auto">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-16">
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img src={infoContent.logoUrl} className="w-12 h-12 object-contain brightness-0 invert" alt="Logo" />
              <h3 className="text-2xl font-black tracking-tight">Biển Đồng Mart</h3>
            </div>
            <p className="text-cyan-100/60 text-sm leading-relaxed font-medium">
              {infoContent.contact.description}
            </p>
            <div className="flex gap-4">
              {infoContent.contact.facebook && (
                <a href={infoContent.contact.facebook} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-cyan-950/50 flex items-center justify-center hover:bg-cyan-800 transition-colors">
                  <Facebook className="w-5 h-5 text-cyan-100" />
                </a>
              )}
              {infoContent.contact.instagram && (
                <a href={infoContent.contact.instagram} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-cyan-950/50 flex items-center justify-center hover:bg-cyan-800 transition-colors">
                  <Instagram className="w-5 h-5 text-cyan-100" />
                </a>
              )}
              {infoContent.contact.youtube && (
                <a href={infoContent.contact.youtube} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-cyan-950/50 flex items-center justify-center hover:bg-cyan-800 transition-colors">
                  <Youtube className="w-5 h-5 text-cyan-100" />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-amber-500 font-black uppercase tracking-[0.2em] text-xs">Về chúng tôi</h4>
            <ul className="space-y-4 text-sm font-bold text-cyan-100/70">
              <li><button onClick={() => setView('marketing')} className="hover:text-amber-400 transition-colors">Câu chuyện thương hiệu</button></li>
              <li><button onClick={() => setView('home')} className="hover:text-amber-400 transition-colors">Sản phẩm đặc sản</button></li>
              <li><button onClick={() => setActiveInfoModal('contact')} className="hover:text-amber-400 transition-colors">Liên hệ hợp tác</button></li>
              <li><button onClick={() => setActiveInfoModal('faq')} className="hover:text-amber-400 transition-colors">Hỏi đáp (FAQ)</button></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="space-y-6">
            <h4 className="text-amber-500 font-black uppercase tracking-[0.2em] text-xs">Hỗ trợ khách hàng</h4>
            <ul className="space-y-4 text-sm font-bold text-cyan-100/70">
              <li><button onClick={() => setActiveInfoModal('shipping')} className="hover:text-amber-400 transition-colors">Chính sách vận chuyển</button></li>
              <li><button onClick={() => setActiveInfoModal('terms')} className="hover:text-amber-400 transition-colors">Điều khoản dịch vụ</button></li>
              <li><button onClick={() => setActiveInfoModal('privacy')} className="hover:text-amber-400 transition-colors">Chính sách bảo mật</button></li>
              <li><button onClick={() => setIsUserOrdersOpen(true)} className="hover:text-amber-400 transition-colors">Tra cứu đơn hàng</button></li>
            </ul>
          </div>

          {/* Contact & Map */}
          <div className="space-y-6">
            <h4 className="text-amber-500 font-black uppercase tracking-[0.2em] text-xs">Thông tin liên hệ</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-500 shrink-0" />
                <p className="text-sm font-bold text-cyan-100/70 leading-relaxed">{infoContent.contact.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-500 shrink-0" />
                <p className="text-sm font-black text-white">{infoContent.contact.phone}</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber-500 shrink-0" />
                <p className="text-sm font-bold text-cyan-100/70">{infoContent.contact.email}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 border-t border-cyan-900 mt-16 sm:mt-24 pt-10 flex flex-col items-center gap-6">
          <p className="text-[10px] font-black text-cyan-700 uppercase tracking-widest text-center">
            {infoContent.contact.copyright || '© 2024 Biển Đồng Mart - Ngọt từ Biển, Đậm từ Đồng. Bảo lưu mọi quyền.'}
          </p>
        </div>
      </footer>

      {/* Modals & Overlays */}
      <CartDrawer 
        isOpen={isCartOpen} onClose={() => setIsCartOpen(false)}
        items={cart} onUpdateQuantity={(id, delta) => setCart(cart.map(i => i.id === id ? {...i, quantity: Math.max(1, i.quantity + delta)} : i))}
        onRemove={id => setCart(cart.filter(i => i.id !== id))}
        paymentMethods={infoContent.paymentMethods}
        onStartCheckout={setActivePaymentMethod}
        currentUser={currentUser}
      />

      <AiAssistant isOpen={isAiOpen} onClose={() => setIsAiOpen(false)} products={products} favorites={favorites} />
      
      <LoginModal 
        isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} 
        onLogin={handleLogin} onSwitchToSignUp={() => {setIsLoginOpen(false); setIsSignUpOpen(true);}}
        registeredUsers={registeredUsers} 
      />

      <SignUpModal 
        isOpen={isSignUpOpen} onClose={() => setIsSignUpOpen(false)}
        onSwitchToLogin={() => {setIsSignUpOpen(false); setIsLoginOpen(true);}}
        onSuccess={handleSignUpSuccess} existingUsers={registeredUsers}
      />

      <QuickPromoModal 
        product={editingPromoProduct} onClose={() => setEditingPromoProduct(null)}
        onSave={(updated) => { handleUpdateProduct(updated); setEditingPromoProduct(null); }}
      />

      <AdminPanel 
        isOpen={isAdminPanelOpen} onClose={() => setIsAdminPanelOpen(false)}
        products={products} onAddProduct={handleUpdateProduct}
        onUpdateProduct={handleUpdateProduct}
        onDeleteProduct={id => setProducts(products.filter(p => p.id !== id))}
        categories={categories} onAddCategory={c => setCategories([...categories, c])}
        onRenameCategory={(o, n) => setCategories(categories.map(c => c === o ? n : c))}
        onDeleteCategory={cat => setCategories(categories.filter(c => c !== cat))}
        infoContent={infoContent} onUpdateInfo={setInfoContent}
        subscribers={[]} onDeleteSubscriber={() => {}}
        orders={orders} onMarkOrdersRead={() => setOrders(prev => prev.map(o => ({...o, isRead: true})))}
        registeredUsers={registeredUsers}
        onUpdateOrder={(upd) => setOrders(orders.map(o => o.id === upd.id ? upd : o))}
        currentUser={currentUser}
        onUpdateUser={handleUpdateProfile}
        onDeleteUser={handleDeleteUser}
        onAddUser={handleAddUserByAdmin}
      />

      <PaymentModal 
        isOpen={!!activePaymentMethod} onClose={() => setActivePaymentMethod(null)}
        method={activePaymentMethod} totalAmount={cartTotal}
        onConfirm={handlePaymentConfirm}
        defaultCustomer={{ 
          name: currentUser?.name || '', 
          phone: currentUser?.phone || '', 
          addressDetails: currentUser?.address 
        }}
        items={cart}
      />

      <ProductDetailModal 
        product={selectedProductDetail} isFavorite={!!selectedProductDetail && favorites.includes(selectedProductDetail.id)}
        onClose={() => setSelectedProductDetail(null)} onAddToCart={addToCart}
        onToggleFavorite={() => selectedProductDetail && setFavorites(prev => prev.includes(selectedProductDetail.id) ? prev.filter(f => f !== selectedProductDetail.id) : [...prev, selectedProductDetail.id])}
        isLoggedIn={!!currentUser}
      />

      <UserOrdersModal isOpen={isUserOrdersOpen} onClose={() => setIsUserOrdersOpen(false)} orders={orders.filter(o => o.customerPhone === currentUser?.phone)} userName={currentUser?.name || ''} />
      
      <UserProfileModal isOpen={isUserProfileOpen} onClose={() => setIsUserProfileOpen(false)} user={currentUser} onUpdate={handleUpdateProfile} />

      <InfoModal 
        isOpen={!!activeInfoModal} 
        onClose={() => setActiveInfoModal(null)} 
        type={activeInfoModal} 
        content={infoContent} 
      />
    </div>
  );
};

export default App;
