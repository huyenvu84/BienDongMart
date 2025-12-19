
import React from 'react';
import { X, Package, Calendar, Tag, CheckCircle2, Clock, ChevronRight, Scale, Truck } from 'lucide-react';
import { Order } from '../types';
import { formatPrice } from '../utils';

interface UserOrdersModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  userName: string;
}

export const UserOrdersModal: React.FC<UserOrdersModalProps> = ({ isOpen, onClose, orders, userName }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-cyan-950/80 backdrop-blur-md">
      <div className="absolute inset-0" onClick={onClose} />
      
      <div className="relative w-full max-w-2xl bg-white rounded-[40px] shadow-2xl overflow-hidden animate-bounce-in flex flex-col max-h-[85vh]">
        <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="bg-cyan-700 p-2 rounded-xl shadow-lg shadow-cyan-100">
              <Package className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-cyan-950 tracking-tight">Lịch sử đơn hàng</h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Chào {userName}, đây là các món bạn đã đặt</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white hover:shadow-sm rounded-full transition-all border border-transparent hover:border-slate-200">
            <X className="w-6 h-6 text-slate-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-hide">
          {orders.length === 0 ? (
            <div className="py-20 text-center">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="w-8 h-8 text-slate-200" />
              </div>
              <h3 className="text-lg font-bold text-cyan-950">Bạn chưa có đơn hàng nào</h3>
              <p className="text-slate-500 text-sm mt-2">Đặc sản Biển Đồng đang đợi bạn khám phá và thưởng thức!</p>
              <button 
                onClick={onClose}
                className="mt-8 bg-cyan-700 text-white px-8 py-3 rounded-2xl font-bold text-sm shadow-xl shadow-cyan-100 active:scale-95 transition-all"
              >
                Mua sắm ngay
              </button>
            </div>
          ) : (
            orders.map((order) => (
              <div key={order.id} className="group p-6 bg-white border-2 border-slate-100 rounded-[32px] hover:border-cyan-200 transition-all space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-cyan-600" />
                    <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{order.date}</span>
                  </div>
                  <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                    order.status === 'completed' || order.shippingStatus === 'delivered' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                  }`}>
                    {order.status === 'completed' || order.shippingStatus === 'delivered' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                    {order.shippingStatus === 'delivered' ? 'Đã giao hàng' : (order.shippingStatus === 'shipping' ? 'Đang giao' : 'Đang xử lý')}
                  </div>
                </div>

                <div className="space-y-3">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-100">
                          <img src={item.image} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-cyan-950 leading-none">{item.name}</p>
                          <div className="flex items-center gap-3 mt-1">
                             <span className="text-[10px] text-slate-400 font-medium flex items-center gap-1">
                                <Scale className="w-2.5 h-2.5" /> {item.weight}kg
                             </span>
                             <span className="text-[10px] text-slate-400 font-medium">Số lượng: {item.quantity}</span>
                          </div>
                        </div>
                      </div>
                      <span className="text-sm font-black text-cyan-800">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                  
                  <div className="flex justify-between items-center py-2 border-t border-slate-50">
                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <Truck className="w-3 h-3" /> Phí vận chuyển
                     </span>
                     <span className={`text-xs font-bold ${order.shippingFee === 0 ? 'text-emerald-600' : 'text-slate-600'}`}>
                        {order.shippingFee === 0 ? 'Miễn phí' : formatPrice(order.shippingFee)}
                     </span>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-slate-50">
                  <div className="flex items-center gap-2 text-slate-400">
                    <Tag className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">{order.paymentMethod}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-0.5">Tổng thanh toán</p>
                    <p className="text-xl font-black text-amber-600 tracking-tight">{formatPrice(order.total)}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-100 text-center">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Biển Đồng Mart - Ngọt từ Biển, Đậm từ Đồng</p>
        </div>
      </div>
    </div>
  );
};
