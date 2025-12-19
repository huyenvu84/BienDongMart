
import { Product, CartItem } from './types';

/**
 * Tính giá thực tế của sản phẩm sau khi áp dụng khuyến mãi
 */
export const getEffectivePrice = (product: Product | CartItem): number => {
  if (product.promoPrice && product.promoPrice < product.price) {
    return product.promoPrice;
  }
  if (product.promoPercent && product.promoPercent > 0) {
    return Math.round(product.price * (1 - product.promoPercent / 100));
  }
  return product.price;
};

/**
 * Định dạng giá tiền với đơn vị 'k'
 */
export const formatPrice = (amount: number): string => {
  return `${amount.toLocaleString('vi-VN')}k`;
};

/**
 * Tính toán phần trăm giảm giá thực tế
 */
export const calculateDiscountPercent = (price: number, promoPrice?: number, promoPercent?: number): number => {
  if (promoPercent) return promoPercent;
  if (promoPrice) return Math.round((1 - promoPrice / price) * 100);
  return 0;
};

/**
 * Tính phí vận chuyển dựa trên chính sách:
 * - MIỄN PHÍ TOÀN QUỐC: 
 *   + Đơn hàng từ 1000k (1 triệu VNĐ)
 *   + Tổng số lượng từ 4 sản phẩm
 *   + Tổng khối lượng từ 4kg
 * - ƯU ĐÃI RIÊNG VĨNH LONG:
 *   + Miễn phí chỉ từ 2kg (thay vì 4kg)
 *   + Các mốc khác giữ nguyên (4 sản phẩm hoặc 1 triệu)
 * - Các trường hợp khác tính phí 30k.
 */
export const calculateShippingFee = (items: CartItem[], province?: string): number => {
  if (items.length === 0) return 0;
  
  const subtotal = items.reduce((acc, item) => acc + getEffectivePrice(item) * item.quantity, 0);
  const totalWeight = items.reduce((acc, item) => acc + (item.weight * item.quantity), 0);
  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);

  // 1. Miễn phí toàn quốc cho đơn từ 1 triệu hoặc từ 4 sản phẩm
  if (subtotal >= 1000 || totalCount >= 4) return 0;

  // 2. Miễn phí dựa trên khối lượng (Ưu đãi Vĩnh Long 2kg, Tỉnh khác 4kg)
  const weightThreshold = province === "Vĩnh Long" ? 2 : 4;
  if (totalWeight >= weightThreshold) {
    return 0;
  }

  return 30; // Phí tiêu chuẩn 30k
};
