
import React, { useState, useEffect, useMemo } from 'react';
import { Product, InfoContent, Subscriber, PaymentMethod, Order, User as UserType, ShippingStatus, PaymentStatus, UserAddress } from '../types';
import { 
  X, Plus, Tag, Edit3, Trash2, List, Info, Users, CreditCard, 
  Truck, BarChart3, Package, Calendar, User, Phone, MapPin, 
  Search, Filter, ChevronRight, Save, LayoutGrid, 
  ArrowUpRight, CircleAlert, BellRing, ImageIcon, Settings, 
  ArrowUpDown, ArrowUp, ArrowDown, UserPlus, 
  Mail, Wallet, ShoppingBag, ShieldCheck, CheckCircle2, 
  Clock, XCircle, AlertCircle, Megaphone, Star, Check, 
  Anchor, Coffee, Zap, ChevronDown, Lock, Scale, Percent, ScaleIcon, UserCog, UserMinus, Shield, HelpCircle,
  Facebook, Instagram, Youtube, QrCode
} from 'lucide-react';
import { formatPrice, getEffectivePrice, calculateDiscountPercent } from '../utils';
import { PROVINCES } from '../geographyData';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  categories: string[];
  onAddCategory: (name: string) => void;
  onRenameCategory: (oldName: string, newName: string) => void;
  onDeleteCategory: (name: string) => void;
  infoContent: InfoContent;
  onUpdateInfo: (info: InfoContent) => void;
  subscribers: Subscriber[];
  onDeleteSubscriber: (id: string) => void;
  orders: Order[];
  onMarkOrdersRead: () => void;
  registeredUsers: UserType[];
  onUpdateOrder: (order: Order) => void;
  currentUser: UserType | null;
  onUpdateUser: (user: UserType) => void;
  onDeleteUser: (phone: string) => void;
  onAddUser?: (user: UserType) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ 
  isOpen, onClose, products, onAddProduct, onUpdateProduct, onDeleteProduct,
  categories, onAddCategory, onRenameCategory, onDeleteCategory, infoContent, onUpdateInfo,
  orders, onMarkOrdersRead, registeredUsers, onUpdateOrder, currentUser, onUpdateUser, onDeleteUser, onAddUser
}) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'categories' | 'orders' | 'users' | 'marketing' | 'settings'>('dashboard');
  const [tempInfo, setTempInfo] = useState<InfoContent>(infoContent);
  const [productSearch, setProductSearch] = useState('');
  const [orderSearch, setOrderSearch] = useState('');
  const [userSearch, setUserSearch] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState<'all' | 'admin' | 'member'>('all');
  
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editingUser, setEditingUser] = useState<UserType | null>(null);
  const [isAddingUser, setIsAddingUser] = useState(false);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  
  const [shippingFilter, setShippingFilter] = useState<ShippingStatus | 'all'>('all');
  const [paymentFilter, setPaymentFilter] = useState<PaymentStatus | 'all'>('all');
  const [lowStockOnly, setLowStockOnly] = useState(false);
  const [promoOnly, setPromoOnly] = useState(false);

  const [newCatName, setNewCatName] = useState('');
  const [renamingCat, setRenamingCat] = useState<{old: string, new: string} | null>(null);

  // New User State
  const [newUser, setNewUser] = useState<Partial<UserType>>({ role: 'member', address: { province: '', district: '', ward: '', detail: '' } });
  const [userError, setUserError] = useState('');

  useEffect(() => { if (isOpen) setTempInfo(JSON.parse(JSON.stringify(infoContent))); }, [isOpen, infoContent]);
  useEffect(() => { if (activeTab === 'orders' && isOpen) onMarkOrdersRead(); }, [activeTab, isOpen, onMarkOrdersRead]);

  const totalRevenue = orders.filter(o => o.paymentStatus === 'paid').reduce((acc, order) => acc + order.total, 0);
  const unreadCount = orders.filter(o => !o.isRead).length;

  const filteredProducts = useMemo(() => 
    products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(productSearch.toLowerCase());
      const matchesLowStock = !lowStockOnly || p.stock < 10;
      const matchesPromo = !promoOnly || (p.promoPrice || (p.promoPercent && p.promoPercent > 0));
      return matchesSearch && matchesLowStock && matchesPromo;
    }),
  [products, productSearch, lowStockOnly, promoOnly]);

  const filteredUsers = useMemo(() => 
    registeredUsers.filter(u => {
      const matchesSearch = (u.name || '').toLowerCase().includes(userSearch.toLowerCase()) || (u.phone && u.phone.includes(userSearch));
      const matchesRole = userRoleFilter === 'all' || u.role === userRoleFilter;
      return matchesSearch && matchesRole;
    }),
  [registeredUsers, userSearch, userRoleFilter]);

  const sortedAndFilteredOrders = useMemo(() => {
    let result = orders.filter(o => {
      const matchesSearch = o.id.toLowerCase().includes(orderSearch.toLowerCase()) || 
        o.customerName.toLowerCase().includes(orderSearch.toLowerCase()) ||
        o.customerPhone.includes(orderSearch);
      return matchesSearch && (shippingFilter === 'all' || o.shippingStatus === shippingFilter) && (paymentFilter === 'all' || o.paymentStatus === paymentFilter);
    });
    result.sort((a, b) => (parseInt(b.id.split('-')[1]) || 0) - (parseInt(a.id.split('-')[1]) || 0));
    return result;
  }, [orders, orderSearch, shippingFilter, paymentFilter]);

  const handleInfoSave = () => { onUpdateInfo(tempInfo); alert('Cấu hình toàn bộ hệ thống đã được lưu thành công!'); };

  const handleUpdateUserSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUser) {
      onUpdateUser(editingUser);
      setEditingUser(null);
    }
  };

  const handleAddNewUser = (e: React.FormEvent) => {
    e.preventDefault();
    setUserError('');
    if (!newUser.phone || !newUser.name) {
      setUserError('Vui lòng nhập SĐT và Họ tên');
      return;
    }
    if (registeredUsers.find(u => u.phone === newUser.phone)) {
      setUserError('Số điện thoại này đã tồn tại!');
      return;
    }
    if (onAddUser) {
      onAddUser(newUser as UserType);
      setIsAddingUser(false);
      setNewUser({ role: 'member', address: { province: '', district: '', ward: '', detail: '' } });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end overflow-hidden">
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full lg:max-w-5xl bg-slate-50 h-full shadow-2xl flex flex-col transform animate-slide-left border-l border-slate-200">
        
        {/* Navigation Header */}
        <div className="bg-white border-b border-slate-200 pt-6 px-4 sm:px-8 z-10 shrink-0">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="bg-cyan-700 p-2.5 rounded-xl shadow-lg shadow-cyan-100">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-black text-slate-800 tracking-tight">Quản trị Hệ thống</h2>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Biển Đồng Mart Dashboard</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2.5 hover:bg-slate-50 rounded-full transition-all text-slate-400">
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <div className="flex gap-1.5 overflow-x-auto pb-4 scrollbar-hide -mx-2 px-2">
            {[
              { id: 'dashboard', icon: LayoutGrid, label: 'Thống kê' },
              { id: 'orders', icon: Package, label: 'Đơn hàng', hasBadge: unreadCount > 0 },
              { id: 'products', icon: ShoppingBag, label: 'Sản phẩm' },
              { id: 'users', icon: Users, label: 'Thành viên' },
              { id: 'marketing', icon: Megaphone, label: 'Marketing' },
              { id: 'categories', icon: Tag, label: 'Danh mục' },
              { id: 'settings', icon: Settings, label: 'Cấu hình' }
            ].map((tab) => (
              <button 
                key={tab.id} 
                onClick={() => setActiveTab(tab.id as any)} 
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-[10px] font-black transition-all relative whitespace-nowrap border-2 ${
                  activeTab === tab.id 
                    ? 'bg-cyan-700 border-cyan-700 text-white shadow-lg' 
                    : 'bg-white border-slate-100 text-slate-500 hover:border-slate-200'
                }`}
              >
                <tab.icon className="w-3.5 h-3.5" /> {tab.label}
                {tab.hasBadge && (
                  <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-[8px] h-4 w-4 rounded-full flex items-center justify-center border-2 border-white font-black">
                    {unreadCount}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Content */}
        <div className="flex-1 overflow-y-auto bg-slate-50 p-4 sm:p-8 scrollbar-hide pb-32">
          {activeTab === 'dashboard' && (
            <div className="space-y-6 animate-fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm">
                  <div className="bg-emerald-50 p-2.5 rounded-xl text-emerald-700 w-fit mb-4"><CreditCard className="w-5 h-5" /></div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Doanh thu thu về</p>
                  <h3 className="text-3xl font-black text-slate-800 tracking-tight mt-1">{formatPrice(totalRevenue)}</h3>
                </div>
                <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm">
                  <div className="bg-amber-50 p-2.5 rounded-xl text-amber-600 w-fit mb-4"><Package className="w-5 h-5" /></div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Đơn hàng mới</p>
                  <h3 className="text-3xl font-black text-slate-800 tracking-tight mt-1">{orders.filter(o => o.shippingStatus === 'pending').length}</h3>
                </div>
                <div className="bg-cyan-800 p-6 rounded-[32px] text-white shadow-xl shadow-cyan-900/20 flex flex-col justify-between overflow-hidden relative group">
                  <Users className="absolute -bottom-6 -right-6 w-24 h-24 opacity-10 group-hover:scale-110 transition-transform" />
                  <p className="text-[10px] font-bold opacity-60 uppercase tracking-widest mb-1">Thành viên</p>
                  <h3 className="text-3xl font-black">{registeredUsers.length}</h3>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-wrap gap-4 items-center justify-between mb-4">
                 <div className="relative flex-1 min-w-[240px]">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="text" placeholder="Tìm theo Mã đơn, Tên khách, SĐT..." className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm" value={orderSearch} onChange={e => setOrderSearch(e.target.value)} />
                 </div>
                 <div className="flex gap-2">
                    <select className="px-4 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-bold" value={shippingFilter} onChange={e => setShippingFilter(e.target.value as any)}>
                       <option value="all">Vận chuyển: Tất cả</option>
                       <option value="pending">Đang xử lý</option>
                       <option value="shipping">Đang giao</option>
                       <option value="delivered">Đã giao</option>
                       <option value="cancelled">Đã hủy</option>
                    </select>
                    <select className="px-4 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-bold" value={paymentFilter} onChange={e => setPaymentFilter(e.target.value as any)}>
                       <option value="all">Thanh toán: Tất cả</option>
                       <option value="pending">Chưa trả</option>
                       <option value="paid">Đã thanh toán</option>
                    </select>
                 </div>
              </div>

              <div className="space-y-4">
                {sortedAndFilteredOrders.map(order => (
                  <div key={order.id} className={`bg-white p-6 rounded-[32px] border-2 transition-all ${order.isRead ? 'border-slate-100' : 'border-cyan-200 bg-cyan-50/10 shadow-lg'}`}>
                    <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                       <div>
                          <div className="flex items-center gap-2 mb-1">
                             <h4 className="font-black text-cyan-950">Đơn: {order.id}</h4>
                             {!order.isRead && <span className="bg-cyan-700 text-white text-[8px] font-black uppercase px-2 py-0.5 rounded-full">Mới</span>}
                          </div>
                          <p className="text-xs text-slate-400 font-bold">{order.date}</p>
                       </div>
                       <div className="flex flex-col items-end">
                          <span className="text-lg font-black text-amber-600">{formatPrice(order.total)}</span>
                          <span className="text-[10px] font-bold text-slate-400 uppercase">{order.paymentMethod}</span>
                       </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 bg-slate-50 rounded-2xl mb-4 border border-slate-100">
                       <div className="space-y-2">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2"><User className="w-3 h-3" /> Người nhận</p>
                          <p className="text-sm font-black text-cyan-900">{order.customerName} - {order.customerPhone}</p>
                          <p className="text-xs text-slate-500 font-medium">{order.customerAddress}</p>
                       </div>
                       <div className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-1">
                                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Trạng thái giao</label>
                                <select className="w-full p-2 bg-white border border-slate-200 rounded-xl text-[10px] font-black" value={order.shippingStatus} onChange={e => onUpdateOrder({...order, shippingStatus: e.target.value as any})}>
                                   <option value="pending">Chờ xử lý</option>
                                   <option value="shipping">Đang giao</option>
                                   <option value="delivered">Đã giao</option>
                                   <option value="cancelled">Đã hủy</option>
                                </select>
                             </div>
                             <div className="space-y-1">
                                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Thanh toán</label>
                                <select className="w-full p-2 bg-white border border-slate-200 rounded-xl text-[10px] font-black" value={order.paymentStatus} onChange={e => onUpdateOrder({...order, paymentStatus: e.target.value as any})}>
                                   <option value="pending">Chưa trả</option>
                                   <option value="paid">Đã thanh toán</option>
                                </select>
                             </div>
                          </div>
                       </div>
                    </div>

                    <div className="space-y-2">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Chi tiết mặt hàng</p>
                       {order.items.map((item, idx) => (
                         <div key={idx} className="flex justify-between items-center text-xs py-1 border-b border-slate-50 last:border-0">
                           <span className="font-bold text-slate-600">{item.name} x{item.quantity}</span>
                           <span className="font-black text-cyan-900">{formatPrice(getEffectivePrice(item) * item.quantity)}</span>
                         </div>
                       ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-wrap gap-4 items-center justify-between mb-4">
                 <div className="relative flex-1 min-w-[240px]">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="text" placeholder="Tìm sản phẩm..." className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm" value={productSearch} onChange={e => setProductSearch(e.target.value)} />
                 </div>
                 <button onClick={() => setIsAddingProduct(true)} className="bg-cyan-700 text-white px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-cyan-900/10">
                    <Plus className="w-4 h-4" /> Thêm sản phẩm mới
                 </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
                {filteredProducts.map(p => (
                  <div key={p.id} className="bg-white p-4 rounded-3xl border border-slate-100 flex gap-4 hover:shadow-md transition-shadow">
                    <img src={p.image} className="w-24 h-24 object-cover rounded-2xl border border-slate-50" />
                    <div className="flex-1 min-w-0">
                       <h4 className="font-black text-cyan-950 truncate">{p.name}</h4>
                       <div className="flex items-center gap-3 mt-1">
                          <span className="text-amber-600 font-black text-sm">{p.price}k</span>
                          <span className="text-[10px] font-bold text-slate-400 uppercase">{p.category}</span>
                       </div>
                       <div className="flex items-center gap-4 mt-3">
                          <div className={`flex items-center gap-1.5 px-2 py-1 rounded-lg ${p.stock < 10 ? 'bg-rose-50 text-rose-600' : 'bg-slate-50 text-slate-500'}`}>
                             <Package className="w-3 h-3" />
                             <span className="text-[10px] font-black uppercase">Tồn: {p.stock}</span>
                          </div>
                          <div className="flex items-center gap-2 ml-auto">
                             <button onClick={() => setEditingProduct(p)} className="p-2 text-cyan-600 hover:bg-cyan-50 rounded-xl transition-colors"><Edit3 className="w-4 h-4" /></button>
                             <button onClick={() => onDeleteProduct(p.id)} className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors"><Trash2 className="w-4 h-4" /></button>
                          </div>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-wrap gap-4 items-center justify-between mb-4">
                 <div className="relative flex-1 min-w-[240px]">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="text" placeholder="Tìm thành viên qua Tên, SĐT..." className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm" value={userSearch} onChange={e => setUserSearch(e.target.value)} />
                 </div>
                 <div className="flex gap-2">
                    <select className="px-4 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-bold" value={userRoleFilter} onChange={e => setUserRoleFilter(e.target.value as any)}>
                        <option value="all">Tất cả vai trò</option>
                        <option value="admin">Quản trị viên</option>
                        <option value="member">Thành viên</option>
                    </select>
                    <button onClick={() => setIsAddingUser(true)} className="bg-cyan-700 text-white px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-cyan-900/10">
                        <UserPlus className="w-4 h-4" /> Thêm thành viên
                    </button>
                 </div>
              </div>

              <div className="bg-white rounded-[32px] border border-slate-100 overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Họ tên & SĐT</th>
                      <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Vai trò</th>
                      <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {filteredUsers.map(user => (
                      <tr key={user.phone} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4">
                           <div className="font-bold text-cyan-950">{user.name}</div>
                           <div className="text-xs text-slate-400">{user.phone}</div>
                        </td>
                        <td className="px-6 py-4">
                           <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${user.role === 'admin' ? 'bg-cyan-100 text-cyan-700' : 'bg-slate-100 text-slate-600'}`}>
                              {user.role}
                           </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                           <button onClick={() => setEditingUser(user)} className="p-2 text-cyan-600 hover:bg-cyan-100 rounded-xl transition-colors"><Edit3 className="w-4 h-4" /></button>
                           {user.phone !== currentUser?.phone && (
                             <button onClick={() => onDeleteUser(user.phone)} className="p-2 text-rose-500 hover:bg-rose-100 rounded-xl transition-colors"><Trash2 className="w-4 h-4" /></button>
                           )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'categories' && (
            <div className="space-y-6 animate-fade-in">
              <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
                 <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-3">
                    <Tag className="w-5 h-5 text-cyan-600" /> Quản lý danh mục sản phẩm
                 </h3>
                 <div className="flex gap-2 mb-8">
                    <input type="text" placeholder="Tên danh mục mới..." className="flex-1 px-5 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold" value={newCatName} onChange={e => setNewCatName(e.target.value)} />
                    <button onClick={() => { if(newCatName){ onAddCategory(newCatName); setNewCatName(''); } }} className="bg-cyan-700 text-white px-6 py-3 rounded-2xl text-xs font-black uppercase">Thêm</button>
                 </div>
                 <div className="space-y-3">
                   {categories.filter(c => c !== 'Tất cả').map(cat => (
                     <div key={cat} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl group">
                        {renamingCat?.old === cat ? (
                          <input autoFocus className="bg-white px-3 py-1 rounded-lg text-sm font-bold border-2 border-cyan-400 outline-none" value={renamingCat.new} onChange={e => setRenamingCat({...renamingCat, new: e.target.value})} onBlur={() => { onRenameCategory(cat, renamingCat.new); setRenamingCat(null); }} onKeyDown={e => e.key === 'Enter' && (onRenameCategory(cat, renamingCat.new), setRenamingCat(null))} />
                        ) : (
                          <span className="font-bold text-cyan-900">{cat}</span>
                        )}
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                           <button onClick={() => setRenamingCat({old: cat, new: cat})} className="p-2 text-cyan-600 hover:bg-white rounded-xl"><Edit3 className="w-4 h-4" /></button>
                           <button onClick={() => onDeleteCategory(cat)} className="p-2 text-rose-500 hover:bg-white rounded-xl"><Trash2 className="w-4 h-4" /></button>
                        </div>
                     </div>
                   ))}
                 </div>
              </div>
            </div>
          )}

          {activeTab === 'marketing' && (
            <div className="space-y-6 animate-fade-in">
              <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8">
                 <h3 className="text-lg font-black text-slate-800 flex items-center gap-3">
                    <Megaphone className="w-5 h-5 text-amber-500" /> Cấu hình Marketing & Story
                 </h3>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-4">
                      <h4 className="font-black text-cyan-950 text-sm uppercase tracking-wider flex items-center gap-2">
                        <Anchor className="w-4 h-4 text-cyan-600" /> Story Biển (Marketing)
                      </h4>
                      <input type="text" placeholder="Tiêu đề Story Biển" className="w-full px-5 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold" value={tempInfo.seaStory.title} onChange={e => setTempInfo({...tempInfo, seaStory: {...tempInfo.seaStory, title: e.target.value}})} />
                      <textarea rows={4} className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl text-sm font-bold resize-none" value={tempInfo.seaStory.description} onChange={e => setTempInfo({...tempInfo, seaStory: {...tempInfo.seaStory, description: e.target.value}})} />
                      <div className="space-y-1">
                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Hình ảnh Story Biển</label>
                        <input type="text" className="w-full px-5 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold" value={tempInfo.seaStory.image} onChange={e => setTempInfo({...tempInfo, seaStory: {...tempInfo.seaStory, image: e.target.value}})} />
                      </div>
                   </div>

                   <div className="space-y-4">
                      <h4 className="font-black text-cyan-950 text-sm uppercase tracking-wider flex items-center gap-2">
                        <Coffee className="w-4 h-4 text-amber-600" /> Story Đồng (Marketing)
                      </h4>
                      <input type="text" placeholder="Tiêu đề Story Đồng" className="w-full px-5 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold" value={tempInfo.fieldStory.title} onChange={e => setTempInfo({...tempInfo, fieldStory: {...tempInfo.fieldStory, title: e.target.value}})} />
                      <textarea rows={4} className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl text-sm font-bold resize-none" value={tempInfo.fieldStory.description} onChange={e => setTempInfo({...tempInfo, fieldStory: {...tempInfo.fieldStory, description: e.target.value}})} />
                      <div className="space-y-1">
                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Hình ảnh Story Đồng</label>
                        <input type="text" className="w-full px-5 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold" value={tempInfo.fieldStory.image} onChange={e => setTempInfo({...tempInfo, fieldStory: {...tempInfo.fieldStory, image: e.target.value}})} />
                      </div>
                   </div>
                 </div>
              </div>

              <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-6">
                 <h3 className="text-sm font-black text-slate-800 uppercase tracking-[0.2em]">Chọn sản phẩm hiển thị ở trang giới thiệu</h3>
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                   {products.map(p => (
                     <button key={p.id} onClick={() => onUpdateProduct({...p, showInMarketing: !p.showInMarketing})} className={`p-4 rounded-[24px] border-2 transition-all flex flex-col items-center text-center gap-2 ${p.showInMarketing ? 'border-cyan-500 bg-cyan-50' : 'border-slate-100 bg-white hover:border-slate-200'}`}>
                        <img src={p.image} className="w-12 h-12 object-cover rounded-xl" />
                        <span className="text-[10px] font-black text-cyan-950 line-clamp-1">{p.name}</span>
                        {p.showInMarketing && <CheckCircle2 className="w-4 h-4 text-cyan-600" />}
                     </button>
                   ))}
                 </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-8 animate-fade-in">
              {/* Banner & Logo */}
              <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-6">
                <h3 className="text-lg font-black text-slate-800 flex items-center gap-3">
                  <ImageIcon className="w-5 h-5 text-cyan-600" /> Nhận diện & Banner
                </h3>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Đường dẫn Logo</label>
                    <input type="text" className="w-full px-5 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold" value={tempInfo.logoUrl} onChange={e => setTempInfo({...tempInfo, logoUrl: e.target.value})} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Tiêu đề Banner</label>
                      <input type="text" className="w-full px-5 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold" value={tempInfo.promo.title} onChange={e => setTempInfo({...tempInfo, promo: {...tempInfo.promo, title: e.target.value}})} />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phụ đề Banner</label>
                      <input type="text" className="w-full px-5 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold" value={tempInfo.promo.subtitle} onChange={e => setTempInfo({...tempInfo, promo: {...tempInfo.promo, subtitle: e.target.value}})} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer & Socials Section */}
              <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-6">
                <h3 className="text-lg font-black text-slate-800 flex items-center gap-3">
                  <LayoutGrid className="w-5 h-5 text-cyan-600" /> Quản lý Chân trang & Mạng xã hội
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                   <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2"><Facebook className="w-3 h-3" /> Facebook URL</label>
                      <input type="text" className="w-full px-5 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold" value={tempInfo.contact.facebook || ''} onChange={e => setTempInfo({...tempInfo, contact: {...tempInfo.contact, facebook: e.target.value}})} />
                   </div>
                   <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2"><Instagram className="w-3 h-3" /> Instagram URL</label>
                      <input type="text" className="w-full px-5 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold" value={tempInfo.contact.instagram || ''} onChange={e => setTempInfo({...tempInfo, contact: {...tempInfo.contact, instagram: e.target.value}})} />
                   </div>
                   <div className="space-y-1">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2"><Youtube className="w-3 h-3" /> Youtube URL</label>
                      <input type="text" className="w-full px-5 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold" value={tempInfo.contact.youtube || ''} onChange={e => setTempInfo({...tempInfo, contact: {...tempInfo.contact, youtube: e.target.value}})} />
                   </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nội dung Bản quyền (Copyright)</label>
                  <input type="text" className="w-full px-5 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold" value={tempInfo.contact.copyright || ''} onChange={e => setTempInfo({...tempInfo, contact: {...tempInfo.contact, copyright: e.target.value}})} placeholder="Ví dụ: © 2024 Biển Đồng Mart..." />
                </div>
              </div>

              {/* Contact Info */}
              <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-6">
                <h3 className="text-lg font-black text-slate-800 flex items-center gap-3">
                  <Phone className="w-5 h-5 text-cyan-600" /> Thông tin liên lạc
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Hotline</label>
                    <input type="text" className="w-full px-5 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold" value={tempInfo.contact.phone} onChange={e => setTempInfo({...tempInfo, contact: {...tempInfo.contact, phone: e.target.value}})} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email</label>
                    <input type="email" className="w-full px-5 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold" value={tempInfo.contact.email} onChange={e => setTempInfo({...tempInfo, contact: {...tempInfo.contact, email: e.target.value}})} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Địa chỉ</label>
                    <input type="text" className="w-full px-5 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold" value={tempInfo.contact.address} onChange={e => setTempInfo({...tempInfo, contact: {...tempInfo.contact, address: e.target.value}})} />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Mô tả Footer</label>
                  <textarea rows={3} className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl text-sm font-bold resize-none" value={tempInfo.contact.description} onChange={e => setTempInfo({...tempInfo, contact: {...tempInfo.contact, description: e.target.value}})} />
                </div>
              </div>

              {/* Payment Methods */}
              <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-6">
                <h3 className="text-lg font-black text-slate-800 flex items-center gap-3">
                  <CreditCard className="w-5 h-5 text-cyan-600" /> Cấu hình Thanh toán QR & Chuyển khoản
                </h3>
                <div className="space-y-8">
                  {tempInfo.paymentMethods.map((method, idx) => (
                    <div key={method.id} className="p-8 bg-slate-50 rounded-[32px] border border-slate-200 shadow-inner relative group">
                       <div className="flex items-center justify-between mb-6">
                          <div className="flex items-center gap-3">
                             <div className="bg-cyan-700 p-2 rounded-xl text-white">
                                <QrCode className="w-4 h-4" />
                             </div>
                             <h4 className="font-black text-cyan-950 text-sm uppercase tracking-tight">Cấu hình: {method.name}</h4>
                          </div>
                          <div className="flex items-center gap-2">
                             <span className={`text-[9px] font-black uppercase ${method.isActive ? 'text-emerald-600' : 'text-slate-400'}`}>
                                {method.isActive ? 'Đang hoạt động' : 'Đang tạm ẩn'}
                             </span>
                             <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" checked={method.isActive} onChange={e => {
                                   const newMethods = [...tempInfo.paymentMethods];
                                   newMethods[idx].isActive = e.target.checked;
                                   setTempInfo({...tempInfo, paymentMethods: newMethods});
                                }} className="sr-only peer" />
                                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-700"></div>
                             </label>
                          </div>
                       </div>
                       
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                             <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Tên Ngân hàng / Phương thức</label>
                                <input type="text" className="w-full px-5 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold" value={method.name} onChange={e => {
                                   const newMethods = [...tempInfo.paymentMethods];
                                   newMethods[idx].name = e.target.value;
                                   setTempInfo({...tempInfo, paymentMethods: newMethods});
                                }} />
                             </div>
                             <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Tên tài khoản / Chủ thẻ</label>
                                <input type="text" className="w-full px-5 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold" value={method.accountName} onChange={e => {
                                   const newMethods = [...tempInfo.paymentMethods];
                                   newMethods[idx].accountName = e.target.value;
                                   setTempInfo({...tempInfo, paymentMethods: newMethods});
                                }} />
                             </div>
                             <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Số tài khoản / SĐT MoMo</label>
                                <input type="text" className="w-full px-5 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold" value={method.accountNumber} onChange={e => {
                                   const newMethods = [...tempInfo.paymentMethods];
                                   newMethods[idx].accountNumber = e.target.value;
                                   setTempInfo({...tempInfo, paymentMethods: newMethods});
                                }} />
                             </div>
                          </div>

                          <div className="space-y-4">
                             <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Đường dẫn mã QR (Image URL)</label>
                                <div className="flex gap-2">
                                   <input type="text" className="flex-1 px-5 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold" value={method.qrImage} onChange={e => {
                                      const newMethods = [...tempInfo.paymentMethods];
                                      newMethods[idx].qrImage = e.target.value;
                                      setTempInfo({...tempInfo, paymentMethods: newMethods});
                                   }} placeholder="https://..." />
                                </div>
                             </div>
                             <div className="p-4 bg-white border border-slate-200 rounded-[24px] flex flex-col items-center justify-center gap-2">
                                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Xem trước mã QR</span>
                                {method.qrImage ? (
                                   <img src={method.qrImage} className="w-24 h-24 object-contain rounded-lg border border-slate-100" alt="Preview QR" />
                                ) : (
                                   <div className="w-24 h-24 bg-slate-50 rounded-lg flex flex-col items-center justify-center border-2 border-dashed border-slate-200 text-slate-300">
                                      <ImageIcon className="w-8 h-8" />
                                      <span className="text-[8px] font-bold">Chưa có QR</span>
                                   </div>
                                )}
                             </div>
                          </div>
                       </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Global Floating Actions */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-white/80 backdrop-blur-md border-t border-slate-100 z-30 flex gap-4">
           {activeTab === 'settings' && (
             <button onClick={handleInfoSave} className="flex-1 bg-cyan-700 text-white py-4 rounded-[24px] font-black uppercase tracking-widest shadow-2xl active:scale-95 transition-all flex items-center justify-center gap-3 hover:bg-cyan-800">
               <Save className="w-5 h-5" /> Lưu cấu hình toàn hệ thống
             </button>
           )}
           <button onClick={onClose} className="px-10 py-4 bg-slate-100 text-slate-500 rounded-[24px] font-black uppercase text-xs tracking-widest hover:bg-slate-200 transition-colors">Đóng</button>
        </div>
      </div>

      {/* Add User Modal */}
      {isAddingUser && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-cyan-950/90 backdrop-blur-md">
           <div className="bg-white w-full max-w-2xl rounded-[40px] shadow-2xl overflow-hidden p-8 flex flex-col max-h-[90vh]">
              <div className="flex justify-between items-center mb-6">
                 <div className="flex items-center gap-3">
                   <div className="bg-cyan-700 p-2 rounded-xl text-white">
                      <UserPlus className="w-5 h-5" />
                   </div>
                   <h3 className="text-xl font-black text-cyan-950">Đăng ký thành viên mới</h3>
                 </div>
                 <button onClick={() => setIsAddingUser(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors"><X className="w-6 h-6 text-slate-400" /></button>
              </div>

              {userError && <div className="mb-4 p-3 bg-rose-50 text-rose-600 text-xs font-bold rounded-xl border border-rose-100 text-center">{userError}</div>}

              <form onSubmit={handleAddNewUser} className="flex-1 overflow-y-auto space-y-6 pr-2 scrollbar-hide">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Số điện thoại *</label>
                       <input className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm text-cyan-900" value={newUser.phone || ''} onChange={e => setNewUser({...newUser, phone: e.target.value})} placeholder="09xxxxxxx" />
                    </div>
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Vai trò hệ thống</label>
                       <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm text-cyan-900" value={newUser.role} onChange={e => setNewUser({...newUser, role: e.target.value as any})}>
                          <option value="member">Thành viên (Member)</option>
                          <option value="admin">Quản trị viên (Admin)</option>
                       </select>
                    </div>
                    <div className="space-y-1 md:col-span-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Họ và tên *</label>
                       <input className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm text-cyan-900" value={newUser.name || ''} onChange={e => setNewUser({...newUser, name: e.target.value})} placeholder="Nguyễn Văn A" />
                    </div>
                 </div>

                 <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                       <MapPin className="w-4 h-4 text-cyan-700" />
                       <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Địa chỉ giao hàng (Tùy chọn)</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <div className="space-y-1">
                          <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Tỉnh / Thành phố</label>
                          <select className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-sm" value={newUser.address?.province || ''} onChange={e => setNewUser({...newUser, address: {...(newUser.address || {province: '', district: '', ward: '', detail: ''}), province: e.target.value}})}>
                             <option value="">-- Chọn --</option>
                             {PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
                          </select>
                       </div>
                       <div className="space-y-1">
                          <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Số nhà / Tên đường</label>
                          <input className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-sm" value={newUser.address?.detail || ''} onChange={e => setNewUser({...newUser, address: {...(newUser.address || {province: '', district: '', ward: '', detail: ''}), detail: e.target.value}})} placeholder="123 Đường..." />
                       </div>
                    </div>
                 </div>

                 <div className="flex gap-4 pt-4 sticky bottom-0 bg-white py-2">
                    <button type="submit" className="flex-1 bg-cyan-700 text-white py-4 rounded-[20px] font-black uppercase tracking-widest shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2">
                       <CheckCircle2 className="w-5 h-5" /> Thêm thành viên
                    </button>
                    <button type="button" onClick={() => setIsAddingUser(false)} className="px-10 bg-slate-100 text-slate-500 rounded-[20px] font-black uppercase tracking-widest text-xs">Hủy</button>
                 </div>
              </form>
           </div>
        </div>
      )}

      {/* User Edit Modal */}
      {editingUser && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-cyan-950/90 backdrop-blur-md">
           <div className="bg-white w-full max-w-2xl rounded-[40px] shadow-2xl overflow-hidden p-8 flex flex-col max-h-[90vh]">
              <div className="flex justify-between items-center mb-6">
                 <div className="flex items-center gap-3">
                   <div className="bg-cyan-700 p-2 rounded-xl text-white">
                      <UserCog className="w-5 h-5" />
                   </div>
                   <h3 className="text-xl font-black text-cyan-950">Quản lý thành viên</h3>
                 </div>
                 <button onClick={() => setEditingUser(null)} className="p-2 hover:bg-slate-100 rounded-full transition-colors"><X className="w-6 h-6 text-slate-400" /></button>
              </div>

              <form onSubmit={handleUpdateUserSave} className="flex-1 overflow-y-auto space-y-6 pr-2 scrollbar-hide">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Số điện thoại (ID)</label>
                       <input readOnly className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-2xl font-bold text-sm text-slate-500 cursor-not-allowed" value={editingUser.phone} />
                    </div>
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Vai trò hệ thống</label>
                       <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm text-cyan-900" value={editingUser.role} onChange={e => setEditingUser({...editingUser, role: e.target.value as 'admin' | 'member'})}>
                          <option value="member">Thành viên (Member)</option>
                          <option value="admin">Quản trị viên (Admin)</option>
                       </select>
                    </div>
                    <div className="space-y-1 md:col-span-2">
                       <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Họ và tên</label>
                       <input className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm text-cyan-900" value={editingUser.name || ''} onChange={e => setEditingUser({...editingUser, name: e.target.value})} />
                    </div>
                 </div>

                 <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                       <MapPin className="w-4 h-4 text-cyan-700" />
                       <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Địa chỉ giao hàng mặc định</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <div className="space-y-1">
                          <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Tỉnh / Thành phố</label>
                          <select className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-sm" value={editingUser.address?.province || ''} onChange={e => setEditingUser({...editingUser, address: {...(editingUser.address || {province: '', district: '', ward: '', detail: ''}), province: e.target.value}})}>
                             <option value="">-- Chọn --</option>
                             {PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
                          </select>
                       </div>
                       <div className="space-y-1">
                          <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Quận / Huyện</label>
                          <input className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-sm" value={editingUser.address?.district || ''} onChange={e => setEditingUser({...editingUser, address: {...(editingUser.address || {province: '', district: '', ward: '', detail: ''}), district: e.target.value}})} />
                       </div>
                       <div className="space-y-1">
                          <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Phường / Xã</label>
                          <input className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-sm" value={editingUser.address?.ward || ''} onChange={e => setEditingUser({...editingUser, address: {...(editingUser.address || {province: '', district: '', ward: '', detail: ''}), ward: e.target.value}})} />
                       </div>
                       <div className="space-y-1">
                          <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Số nhà / Tên đường</label>
                          <input className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-sm" value={editingUser.address?.detail || ''} onChange={e => setEditingUser({...editingUser, address: {...(editingUser.address || {province: '', district: '', ward: '', detail: ''}), detail: e.target.value}})} />
                       </div>
                    </div>
                 </div>

                 <div className="flex gap-4 pt-4 sticky bottom-0 bg-white py-2">
                    <button type="submit" className="flex-1 bg-cyan-700 text-white py-4 rounded-[20px] font-black uppercase tracking-widest shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2">
                       <Save className="w-5 h-5" /> Lưu thay đổi
                    </button>
                    <button type="button" onClick={() => setEditingUser(null)} className="px-10 bg-slate-100 text-slate-500 rounded-[20px] font-black uppercase tracking-widest text-xs">Hủy</button>
                 </div>
              </form>
           </div>
        </div>
      )}

      {/* Product Edit Modal (Quick Implementation) */}
      {(editingProduct || isAddingProduct) && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-cyan-950/90 backdrop-blur-md">
           <div className="bg-white w-full max-w-2xl rounded-[40px] shadow-2xl overflow-hidden p-8 flex flex-col max-h-[90vh]">
              <div className="flex justify-between items-center mb-6">
                 <h3 className="text-xl font-black text-cyan-950">{isAddingProduct ? 'Thêm đặc sản mới' : 'Chỉnh sửa đặc sản'}</h3>
                 <button onClick={() => { setEditingProduct(null); setIsAddingProduct(false); }} className="p-2 hover:bg-slate-100 rounded-full transition-colors"><X className="w-6 h-6 text-slate-400" /></button>
              </div>
              <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-hide">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Tên sản phẩm</label>
                       <input className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl font-bold" value={editingProduct?.name || ''} onChange={e => setEditingProduct(prev => prev ? {...prev, name: e.target.value} : null)} />
                    </div>
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Danh mục</label>
                       <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl font-bold" value={editingProduct?.category || ''} onChange={e => setEditingProduct(prev => prev ? {...prev, category: e.target.value} : null)}>
                          {categories.map(c => <option key={c} value={c}>{c}</option>)}
                       </select>
                    </div>
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Giá (k)</label>
                       <input type="number" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl font-bold" value={editingProduct?.price || 0} onChange={e => setEditingProduct(prev => prev ? {...prev, price: Number(e.target.value)} : null)} />
                    </div>
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Khối lượng (kg)</label>
                       <input type="number" step="0.1" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl font-bold" value={editingProduct?.weight || 0} onChange={e => setEditingProduct(prev => prev ? {...prev, weight: Number(e.target.value)} : null)} />
                    </div>
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Tồn kho</label>
                       <input type="number" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl font-bold" value={editingProduct?.stock || 0} onChange={e => setEditingProduct(prev => prev ? {...prev, stock: Number(e.target.value)} : null)} />
                    </div>
                    <div className="space-y-1">
                       <label className="text-[10px] font-black text-slate-400 uppercase ml-1">URL Hình ảnh</label>
                       <input className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl font-bold" value={editingProduct?.image || ''} onChange={e => setEditingProduct(prev => prev ? {...prev, image: e.target.value} : null)} />
                    </div>
                 </div>
                 <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Mô tả ngắn</label>
                    <textarea className="w-full px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl font-bold h-20" value={editingProduct?.description || ''} onChange={e => setEditingProduct(prev => prev ? {...prev, description: e.target.value} : null)} />
                 </div>
              </div>
              <div className="pt-6 flex gap-3">
                 <button onClick={() => { if(editingProduct) onUpdateProduct(editingProduct); setEditingProduct(null); setIsAddingProduct(false); }} className="flex-1 bg-cyan-700 text-white py-4 rounded-2xl font-black uppercase shadow-xl active:scale-95 transition-all">Lưu đặc sản</button>
                 <button onClick={() => { setEditingProduct(null); setIsAddingProduct(false); }} className="px-8 bg-slate-100 text-slate-500 rounded-2xl font-black uppercase text-xs">Hủy</button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};
