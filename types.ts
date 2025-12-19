
export interface Product {
  id: string;
  name: string;
  description: string;
  detailedDescription: string;
  price: number;
  promoPrice?: number;
  promoPercent?: number;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  stock: number;
  weight: number;
  showInMarketing?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface UserAddress {
  province: string;
  district: string;
  ward: string;
  detail: string;
}

export interface User {
  phone: string;
  name: string;
  email?: string;
  password?: string;
  role: 'admin' | 'member';
  address?: UserAddress;
}

export type ShippingStatus = 'pending' | 'shipping' | 'delivered' | 'cancelled';
export type PaymentStatus = 'pending' | 'paid';

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  shippingFee: number;
  paymentMethod: string;
  status: 'pending' | 'completed';
  shippingStatus: ShippingStatus;
  paymentStatus: PaymentStatus;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  addressDetails?: UserAddress;
  isRead?: boolean;
}

export interface ContactInfo {
  description: string;
  phone: string;
  email: string;
  address: string;
  facebook?: string;
  instagram?: string;
  youtube?: string;
  copyright?: string;
}

export interface PolicySection {
  content: string;
}

export interface FAQItem {
  q: string;
  a: string;
}

export interface NewsletterConfig {
  title: string;
  description: string;
  placeholder: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  accountName: string;
  accountNumber: string;
  qrImage: string;
  isActive: boolean;
}

export interface Subscriber {
  id: string;
  email: string;
  date: string;
}

export interface PromoConfig {
  title: string;
  subtitle: string;
  imageUrl: string;
  badgeText: string;
  buttonText: string;
}

export interface MarketingStorySection {
  title: string;
  description: string;
  image: string;
}

export interface InfoContent {
  logoUrl: string;
  promo: PromoConfig;
  contact: ContactInfo;
  shipping: PolicySection;
  terms: PolicySection;
  privacy: PolicySection;
  faq: FAQItem[];
  newsletter: NewsletterConfig;
  paymentMethods: PaymentMethod[];
  seaStory: MarketingStorySection;
  fieldStory: MarketingStorySection;
}
