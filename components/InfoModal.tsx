
import React from 'react';
import { X, Mail, Phone, MapPin, Truck, HelpCircle, MessageSquare, Scale, ShieldCheck } from 'lucide-react';
import { InfoContent } from '../types';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'contact' | 'shipping' | 'faq' | 'terms' | 'privacy' | null;
  content: InfoContent;
}

export const InfoModal: React.FC<InfoModalProps> = ({ isOpen, onClose, type, content }) => {
  if (!isOpen || !type) return null;

  const renderContent = () => {
    switch (type) {
      case 'contact':
        return (
          <div className="space-y-6">
            <p className="text-slate-600">{content.contact.description}</p>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="bg-white p-2 rounded-lg shadow-sm"><Phone className="w-5 h-5 text-indigo-600" /></div>
                <div>
                  <h4 className="font-bold text-slate-800">Hotline</h4>
                  <p className="text-sm text-slate-500">{content.contact.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="bg-white p-2 rounded-lg shadow-sm"><Mail className="w-5 h-5 text-indigo-600" /></div>
                <div>
                  <h4 className="font-bold text-slate-800">Email</h4>
                  <p className="text-sm text-slate-500">{content.contact.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="bg-white p-2 rounded-lg shadow-sm"><MapPin className="w-5 h-5 text-indigo-600" /></div>
                <div>
                  <h4 className="font-bold text-slate-800">Địa chỉ</h4>
                  <p className="text-sm text-slate-500">{content.contact.address}</p>
                </div>
              </div>
            </div>
          </div>
        );
      case 'shipping':
        return (
          <div className="space-y-4 text-slate-600 text-sm leading-relaxed whitespace-pre-line font-medium border-l-4 border-cyan-100 pl-4">
            {content.shipping.content}
          </div>
        );
      case 'terms':
        return (
          <div className="space-y-4 text-slate-600 text-sm leading-relaxed whitespace-pre-line font-medium border-l-4 border-amber-100 pl-4">
            {content.terms.content}
          </div>
        );
      case 'privacy':
        return (
          <div className="space-y-4 text-slate-600 text-sm leading-relaxed whitespace-pre-line font-medium border-l-4 border-emerald-100 pl-4">
            {content.privacy.content}
          </div>
        );
      case 'faq':
        return (
          <div className="space-y-4">
            {content.faq.map((item, idx) => (
              <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <h4 className="font-bold text-slate-800 mb-2">Q: {item.q}</h4>
                <p className="text-sm text-slate-500">A: {item.a}</p>
              </div>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  const getHeader = () => {
    if (type === 'contact') return { title: 'Liên hệ', icon: <MessageSquare className="w-6 h-6 text-indigo-600" /> };
    if (type === 'shipping') return { title: 'Chính sách vận chuyển', icon: <Truck className="w-6 h-6 text-indigo-600" /> };
    if (type === 'terms') return { title: 'Điều khoản dịch vụ', icon: <Scale className="w-6 h-6 text-amber-600" /> };
    if (type === 'privacy') return { title: 'Bảo mật thông tin', icon: <ShieldCheck className="w-6 h-6 text-emerald-600" /> };
    return { title: 'Câu hỏi thường gặp', icon: <HelpCircle className="w-6 h-6 text-indigo-600" /> };
  };

  const { title, icon } = getHeader();

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative bg-white w-full max-w-lg rounded-[40px] shadow-2xl overflow-hidden animate-bounce-in max-h-[90vh] flex flex-col">
        <div className="p-6 flex items-center justify-between border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3">
            {icon}
            <h2 className="text-xl font-black text-cyan-950 tracking-tight">{title}</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white hover:shadow-sm rounded-full transition-all">
            <X className="w-6 h-6 text-slate-400" />
          </button>
        </div>
        <div className="p-8 overflow-y-auto scrollbar-hide">
          {renderContent()}
        </div>
        <div className="p-6 border-t border-slate-50 bg-slate-50/50 flex justify-end">
          <button onClick={onClose} className="px-8 py-2.5 bg-cyan-700 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl active:scale-95 transition-all">
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
