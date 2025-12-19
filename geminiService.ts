
import { GoogleGenAI } from "@google/genai";
import { Product } from "./types";

/**
 * Get shopping advice from Gemini AI based on the user's prompt and current product list.
 */
export const getShoppingAdvice = async (userPrompt: string, products: Product[], favorites: string[] = []) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Danh sách tên các sản phẩm khách đang yêu thích
  const favoriteNames = products
    .filter(p => favorites.includes(p.id))
    .map(p => p.name)
    .join(', ');

  // Xây dựng context cực kỳ chi tiết từ bài viết của Admin
  const productContext = products.map(p => {
    const isFav = favorites.includes(p.id) ? "[KHÁCH ĐANG YÊU THÍCH MÓN NÀY]" : "";
    return `SẢN PHẨM: ${p.name} ${isFav}
DANH MỤC: ${p.category}
GIÁ: ${p.price}k
MÔ TẢ NGẮN: ${p.description}
THÔNG TIN CHI TIẾT & HƯỚNG DẪN: ${p.detailedDescription}
---`;
  }).join('\n');
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Đây là kho kiến thức về đặc sản vùng miền của cửa hàng Biển Đồng Mart:\n\n${productContext}\n\nTHÔNG TIN KHÁCH HÀNG: Khách đang thả tim yêu thích các món: ${favoriteNames || 'Chưa có món nào'}.\n\nKHÁCH HÀNG HỎI: ${userPrompt}`,
      config: {
        systemInstruction: `Bạn là 'Chuyên gia Đặc sản Biển Đồng'. Bạn cực kỳ am hiểu về nguồn gốc, cách chế biến, mẹo nấu ăn và cách bảo quản của tất cả sản phẩm trong kho kiến thức. 

NHIỆM VỤ CỦA BẠN:
1. Trả lời câu hỏi của khách hàng một cách thông minh, chân thực và có kiến thức sâu rộng.
2. Nếu khách hỏi về cách nấu, hãy dựa vào phần 'THÔNG TIN CHI TIẾT' để hướng dẫn.
3. Chú ý đến các món khách đang YÊU THÍCH để ưu tiên tư vấn hoặc gợi ý các món tương tự.
4. Slogan: 'Ngọt từ Biển - Đậm từ Đồng'.
5. Giọng văn: Thân thiện, nhiệt tình như một người con vùng quê đang giới thiệu đặc sản nhà mình.`,
      }
    });

    return response.text || "Dạ, em chưa hiểu ý mình lắm, anh/chị có thể nói rõ hơn về món đặc sản mình đang quan tâm không ạ?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Dạ, hiện tại hệ thống tư vấn đang bận một chút, anh/chị vui lòng thử lại sau giây lát ạ!";
  }
};
