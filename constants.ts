
import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Mực Khô Câu Loại 1',
    description: 'Mực ống câu từ vùng biển Phan Thiết, phơi nắng tự nhiên, ngọt thịt và thơm đặc trưng.',
    detailedDescription: 'Mực khô câu loại 1 tại Biển Đồng Mart được tuyển chọn từ những con mực ống tươi ngon nhất, do ngư dân vùng biển Phan Thiết đánh bắt bằng phương pháp câu truyền thống. \n\nƯu điểm vượt trội:\n- Phơi nắng tự nhiên trên tàu ngay sau khi đánh bắt, giữ trọn vị ngọt thanh.\n- Thân mực thẳng, lớp phấn trắng mỏng đều, mùi thơm nồng nàn không tanh.\n- Thịt mực dai nhưng mềm, khi nướng lên xé tơi thành từng sợi bông xốp.\n\nCách bảo quản: Gói kín trong giấy báo, bỏ túi nilon đặt trong ngăn đông tủ lạnh.\nCách dùng: Nướng bằng cồn, than hoặc xào chua ngọt đều tuyệt hảo.',
    price: 450.00,
    category: 'Đặc sản biển',
    image: 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    reviews: 156,
    stock: 20,
    weight: 0.5
  },
  {
    id: '2',
    name: 'Khô Cá Sặc Bổi U Minh',
    description: 'Đặc sản vùng đất mũi Cà Mau, cá béo, thịt dai, vị vừa ăn không quá mặn.',
    detailedDescription: 'Cá Sặc Bổi (Sặc Rằn) là linh hồn của vùng đất U Minh Hạ, Cà Mau. Sản phẩm của Biển Đồng Mart được làm từ cá tươi sống, xẻ lứa, tẩm muối theo công thức gia truyền vừa vặn.\n\nĐặc điểm:\n- Cá có kích thước lớn, mình dày, thịt chắc.\n- Phơi đủ nắng giúp thịt cá dai ngon, không bị bở.\n- Vị mặn dịu đặc trưng, phù hợp cho người thích ăn thanh đạm.\n\nMón ngon gợi ý: Gỏi xoài khô cá sặc, khô sặc bổi nướng chấm mắm me, hoặc dùng ăn kèm cơm trắng nóng hổi.',
    price: 180.00,
    category: 'Đặc sản đồng',
    image: 'https://images.unsplash.com/photo-1544070078-a212eda27b49?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    reviews: 89,
    stock: 35,
    weight: 1
  },
  {
    id: '3',
    name: 'Tôm Khô Rạch Gốc',
    description: 'Tôm đất tự nhiên, màu đỏ đẹp, thịt dai ngọt dùng nấu canh hoặc làm gỏi cực ngon.',
    detailedDescription: 'Tôm khô Rạch Gốc (Cà Mau) từ lâu đã nổi tiếng khắp cả nước. Tôm được khai thác hoàn toàn tự nhiên từ rừng đước, rừng mắm.\n\nQuy trình sản xuất:\n- Luộc tôm đúng độ lửa để giữ màu đỏ tự nhiên.\n- Sấy khô bằng công nghệ hiện đại kết hợp nắng gió thiên nhiên.\n- Tách vỏ sạch sẽ, tôm đều tăm tắp.\n\nChế biến: Dùng làm quà biếu cao cấp, nấu canh bầu, trộn củ kiệu hoặc làm kho quẹt.',
    price: 320.00,
    category: 'Đặc sản biển',
    image: 'https://images.unsplash.com/photo-1551248429-40975aa4de74?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    reviews: 210,
    stock: 15,
    weight: 0.5
  },
  {
    id: '4',
    name: 'Khô Cá Lóc Đồng Miền Tây',
    description: 'Cá lóc đồng tự nhiên làm sạch, tẩm ướp tiêu ớt và phơi 3 nắng.',
    detailedDescription: 'Cá lóc đồng Miền Tây gắn liền với bữa cơm dân dã của người dân Nam Bộ. Khô cá lóc tại đây được tẩm ướp gia vị đậm đà, hơi cay nhẹ để kích thích vị giác.\n\nChi tiết:\n- 100% cá lóc đồng, không sử dụng cá nuôi công nghiệp.\n- Loại khô xẻ đẹp mắt, dễ dàng chế biến.\n- Không phẩm màu, không chất bảo quản.\n\nMón ăn: Khô cá lóc nướng xé nhỏ trộn gỏi sầu đâu, hoặc chiên vàng ăn cùng cơm mắm.',
    price: 145.00,
    category: 'Đặc sản đồng',
    image: 'https://images.unsplash.com/photo-1534483909716-6a3d63b5143a?auto=format&fit=crop&q=80&w=600',
    rating: 4.6,
    reviews: 45,
    stock: 12,
    weight: 1
  },
  {
    id: '5',
    name: 'Gạo ST25 Chính Gốc',
    description: 'Gạo ngon nhất thế giới, hạt dài, trắng trong, cơm dẻo và mùi thơm lá dứa.',
    detailedDescription: 'Gạo ST25 do kỹ sư Hồ Quang Cua lai tạo, đạt giải "Gạo ngon nhất thế giới". Đây là niềm tự hào của nông sản Việt.\n\nChất lượng cơm:\n- Hạt gạo dài, trắng trong, không bạc bụng.\n- Cơm dẻo mềm, vị ngọt đậm đà.\n- Mùi thơm lá dứa nồng nàn dù cơm đã nguội.\n\nSử dụng: Phù hợp cho mọi gia đình, đặc biệt là người già và trẻ nhỏ nhờ độ dẻo dễ ăn.',
    price: 35.00,
    category: 'Đặc sản đồng',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=800',
    rating: 5.0,
    reviews: 1240,
    stock: 100,
    weight: 5
  },
  {
    id: '6',
    name: 'Mắm Cá Linh An Giang',
    description: 'Đặc sản mùa nước nổi An Giang, hương vị đậm đà, chuẩn vị quê hương.',
    detailedDescription: 'Mắm cá linh là nguyên liệu không thể thiếu để nấu lẩu mắm hay bún mắm. Được ủ ròng rã nhiều tháng trời theo phương pháp truyền thống.\n\nCông dụng:\n- Chưng thịt trứng, nấu lẩu mắm, bún mắm.\n- Ăn sống cùng rau vườn, chuối chát.\n- Vị mắm đặc trưng của vùng sông nước Cửu Long.',
    price: 65.00,
    category: 'Đặc sản đồng',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    reviews: 78,
    stock: 25,
    weight: 0.5
  },
  {
    id: '7',
    name: 'Rượu Sim Phú Quốc',
    description: 'Ủ từ những hạt sim rừng chín mọng, hương vị thơm ngon và tốt cho sức khỏe.',
    detailedDescription: 'Rượu Sim Phú Quốc là món quà tuyệt vời từ rừng đảo Ngọc. Rượu được lên men tự nhiên từ trái sim rừng chín, mang màu đỏ tím quyến rũ.\n\nLợi ích:\n- Hỗ trợ tiêu hóa, giúp ăn ngon miệng.\n- Giảm nhức mỏi xương khớp ở người già.\n- Nồng độ nhẹ, dễ uống, hậu vị ngọt.',
    price: 210.00,
    category: 'Quà biếu',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    reviews: 134,
    stock: 10,
    weight: 1
  },
  {
    id: '8',
    name: 'Khô Nhái "Vũ Nữ Chân Dài"',
    description: 'Món nhắm trứ danh vùng Bảy Núi, giòn rụm, ngọt thịt, cay cay.',
    detailedDescription: 'Khô nhái hay còn gọi vui là "Vũ nữ chân dài", là món đặc sản cao cấp từ vùng An Giang. \n\nChế biến tinh tế:\n- Nhái cơm được bắt vào ban đêm tại các cánh đồng.\n- Lột vỏ, làm sạch và tẩm ướp tiêu, ớt.\n- Phơi nắng cho khô tự nhiên.\n\nCách dùng: Chiên nước mắm hoặc chiên giòn chấm tương ớt, nhai luôn cả xương rất giòn và béo.',
    price: 380.00,
    category: 'Đặc sản đồng',
    image: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    reviews: 56,
    stock: 8,
    weight: 0.2
  }
];

export const DEFAULT_CATEGORIES: string[] = [
  'Tất cả', 
  'Đặc sản biển', 
  'Đặc sản đồng', 
  'Khô các loại', 
  'Mắm & Gia vị', 
  'Quà biếu'
];

export const DEFAULT_PAYMENT_METHODS: any[] = [
  {
    id: 'cod',
    name: 'Thanh toán khi nhận hàng (COD)',
    accountName: 'Ship hàng tận nơi',
    accountNumber: 'Trả tiền mặt',
    qrImage: '',
    isActive: true
  },
  {
    id: 'momo',
    name: 'MoMo',
    accountName: 'BIEN DONG MART',
    accountNumber: '0916767951',
    qrImage: 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=2|99|0916767951|BIEN%20DONG%20MART||0|0|0|',
    isActive: true
  },
  {
    id: 'bank',
    name: 'Chuyển khoản Ngân hàng',
    accountName: 'NGUYEN VAN BIEN',
    accountNumber: '1029384756',
    qrImage: 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=vietcombank_sample',
    isActive: true
  }
];
