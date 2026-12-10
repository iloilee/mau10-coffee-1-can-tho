export type MenuCategoryId = 'all' | 'coffee' | 'tea_juice' | 'blended' | 'pastry';

export type DrinkSize = 'M' | 'L';
export type SugarLevel = '100%' | '70%' | '50%' | '0%';
export type IceLevel = 'Bình thường' | 'Ít đá' | 'Đá riêng';
export type SortOption = 'featured' | 'price_asc' | 'price_desc';
export type FulfillmentMode = 'pickup' | 'delivery';
export type BookingType = 'table' | 'event' | 'family';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, 'all'>;
  categoryLabel: string;
  price: number;
  sizeUpcharge: number;
  supportsCustomization: boolean;
  servingNote: string;
  description: string;
  tastingNotes: string;
  featured?: boolean;
  popularRank: number;
}

export interface FeaturedCollection {
  id: Exclude<MenuCategoryId, 'all'>;
  kicker: string;
  title: string;
  priceRange: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface RhythmSlot {
  id: string;
  hours: string;
  label: string;
  headline: string;
  description: string;
  highlights: string[];
  recommendedDrink: string;
  image: string;
  imageAlt: string;
}

export interface OperationPillar {
  index: string;
  title: string;
  metric: string;
  description: string;
}

export interface SpaceZone {
  id: string;
  index: string;
  label: string;
  hours: string;
  capacity: string;
  atmosphere: string;
  headline: string;
  description: string;
  highlights: string[];
  recommendedDrink: string;
  image: string;
  imageAlt: string;
  galleryIndex: number;
  objectPosition?: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  zone: string;
  timeNote: string;
  caption: string;
  src: string;
  alt: string;
  objectPosition?: string;
}

const assetUrl = (relativePath: string): string => {
  const base =
    typeof import.meta !== 'undefined' &&
    import.meta.env &&
    typeof import.meta.env.BASE_URL === 'string'
      ? import.meta.env.BASE_URL
      : '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${relativePath.replace(/^\/+/, '')}`;
};

export const CAFE_INFO = {
  brandName: '1% Coffee',
  signageName: '1% COFFEE 24h',
  tagline: 'Cà phê 24 giờ giữa khu vườn đô thị Cần Thơ',
  shortAddress: '8 Đ. Lý Thái Tổ, KDC Hưng Phú, Cần Thơ',
  fullAddress: 'Số 8 Đ. Lý Thái Tổ, Khu Dân Cư Đô Thị Mới Hưng Phú, Phường Hưng Phú, Quận Cái Răng, TP. Cần Thơ, Việt Nam',
  intersectionNote: 'Góc ngã tư Lý Thái Tổ – Hoàng Văn Thái, gần GO! Cần Thơ & Lotte Cinema',
  plusCode: '2Q9M+CW Hưng Phú, Cần Thơ',
  coordinates: {
    lat: 10.0186018,
    lng: 105.7848741,
    display: '10.0186° N, 105.7849° E',
  },
  phoneDisplay: '0974 443 778',
  phoneIntl: '+84 974 443 778',
  phoneHref: 'tel:+84974443778',
  hoursShort: 'Mở cửa 24/24',
  hoursDetail: 'Phục vụ xuyên suốt 24 giờ, Thứ Hai – Chủ Nhật',
  mapsUrl: 'https://maps.app.goo.gl/8VZfnqsKArHhEkFE6',
  googleMapsSummary:
    'Chi nhánh quán cà phê tại địa phương, phục vụ các món ăn nhẹ, nước ép, cà phê thượng hạng trên thế giới trong không gian thoải mái.',
  images: {
    heroPavilion: assetUrl('src/assets/images/hero_pavilion_exterior_1796857581217.jpg'),
    coffeeStudio: assetUrl('src/assets/images/menu_vietnamese_coffee_1796857582485.jpg'),
    teaJuiceStudio: assetUrl('src/assets/images/menu_tropical_tea_juice_1796857582470.jpg'),
    pastryStudio: assetUrl('src/assets/images/menu_pastries_snacks_1796857583136.jpg'),
    gardenFamily: assetUrl('src/assets/images/space_garden_family_1796857584179.jpg'),
    nightPavilion: assetUrl('src/assets/images/space_night_24h_1796857584887.jpg'),
  },
} as const;

export const KEY_FACTS = [
  {
    value: '24/24 Giờ',
    label: 'Phục vụ xuyên ngày đêm, cả cuối tuần & lễ',
  },
  {
    value: '18k – 55k',
    label: 'Mức giá dễ tiếp cận cho sinh viên & gia đình',
  },
  {
    value: '4 Khu vực',
    label: 'Sân vườn mở, Góc làm việc, Gia đình & Sự kiện',
  },
  {
    value: '0974 443 778',
    label: 'Hotline đặt bàn, giao hàng & hợp tác sự kiện',
  },
] as const;

export const MENU_CATEGORIES: { id: MenuCategoryId; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'coffee', label: 'Cà phê Việt & Máy' },
  { id: 'tea_juice', label: 'Trà & Nước ép' },
  { id: 'blended', label: 'Đá xay & Sữa' },
  { id: 'pastry', label: 'Bánh & Ăn nhẹ' },
];

export const FEATURED_COLLECTIONS: FeaturedCollection[] = [
  {
    id: 'coffee',
    kicker: 'Rang xay mỗi ngày',
    title: 'Cà phê Việt & Pha máy thượng hạng',
    priceRange: '18.000đ – 45.000đ',
    description:
      'Từ cà phê phin đậm đà kiểu miền Tây đến Espresso, Cold Brew và Cà phê Muối cân bằng hương vị.',
    image: CAFE_INFO.images.coffeeStudio,
    imageAlt: 'Cà phê sữa đá truyền thống và Espresso Tonic tại 1% Coffee Cần Thơ',
  },
  {
    id: 'tea_juice',
    kicker: 'Giải nhiệt nhiệt đới',
    title: 'Trà trái cây & Nước ép tươi',
    priceRange: '32.000đ – 48.000đ',
    description:
      'Trà ủ lạnh kết hợp đào, vải, chanh dây và nước ép nguyên chất từ trái cây tươi mỗi sáng.',
    image: CAFE_INFO.images.teaJuiceStudio,
    imageAlt: 'Trà đào vải và nước ép cam chanh dây tươi mát tại 1% Coffee',
  },
  {
    id: 'pastry',
    kicker: 'Điểm tâm & Ăn nhẹ 24h',
    title: 'Bánh ngọt & Món ăn nhẹ tại quán',
    priceRange: '25.000đ – 55.000đ',
    description:
      'Croissant bơ giòn, tiramisu và các phần ăn nhẹ nóng hổi cho bữa sáng sớm hoặc làm việc khuya.',
    image: CAFE_INFO.images.pastryStudio,
    imageAlt: 'Bánh sừng bò bơ, tiramisu và món ăn nhẹ tại 1% Coffee Cần Thơ',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'cf-sua-da',
    name: 'Cà phê Sữa Đá 1%',
    category: 'coffee',
    categoryLabel: 'Cà phê Việt & Máy',
    price: 22000,
    sizeUpcharge: 6000,
    supportsCustomization: true,
    servingNote: 'Đá · Nóng',
    description: 'Cốt cà phê Robusta rang vừa đậm vị quyện sữa đặc béo dịu, hậu ngọt sâu chuẩn gu Cần Thơ.',
    tastingNotes: 'Sô-cô-la đen, caramel, hạt dẻ',
    featured: true,
    popularRank: 1,
  },
  {
    id: 'cf-den-da',
    name: 'Cà phê Đen Truyền Thống',
    category: 'coffee',
    categoryLabel: 'Cà phê Việt & Máy',
    price: 18000,
    sizeUpcharge: 5000,
    supportsCustomization: true,
    servingNote: 'Đá · Nóng',
    description: 'Chiết xuất nguyên chất giữ trọn lớp crema tự nhiên, tỉnh táo cho buổi sáng hoặc ca đêm 24h.',
    tastingNotes: 'Cacao rang, thảo mộc nhẹ',
    popularRank: 4,
  },
  {
    id: 'cf-muoi',
    name: 'Cà phê Muối 1%',
    category: 'coffee',
    categoryLabel: 'Cà phê Việt & Máy',
    price: 35000,
    sizeUpcharge: 7000,
    supportsCustomization: true,
    servingNote: 'Đá · Signature',
    description: 'Espresso đậm đà phủ lớp kem muối biển đánh mịn bồng bềnh, mặn dịu hài hòa vị béo thanh.',
    tastingNotes: 'Kem bơ mặn, espresso ngọt hậu',
    featured: true,
    popularRank: 2,
  },
  {
    id: 'espresso-tonic',
    name: 'Espresso Tonic Cam Vàng',
    category: 'coffee',
    categoryLabel: 'Cà phê Việt & Máy',
    price: 42000,
    sizeUpcharge: 8000,
    supportsCustomization: true,
    servingNote: 'Lạnh · Arabica Cầu Đất',
    description: 'Hai lớp espresso chiết xuất từ hạt Arabica kết hợp nước tonic sủi bọt mát lạnh và vỏ cam tươi.',
    tastingNotes: 'Cam chanh tươi, hương hoa, sảng khoái',
    popularRank: 6,
  },
  {
    id: 'bac-xiu',
    name: 'Bạc Xỉu Sữa Tươi',
    category: 'coffee',
    categoryLabel: 'Cà phê Việt & Máy',
    price: 28000,
    sizeUpcharge: 6000,
    supportsCustomization: true,
    servingNote: 'Đá · Nóng',
    description: 'Sữa tươi thanh trùng đánh mịn hòa chút cà phê thơm nhẹ, dễ uống vào cả buổi tối.',
    tastingNotes: 'Sữa béo thanh, hương cà phê dịu',
    popularRank: 5,
  },
  {
    id: 'tra-dao-vai',
    name: 'Trà Đào Vải Nhiệt Đới',
    category: 'tea_juice',
    categoryLabel: 'Trà & Nước ép',
    price: 38000,
    sizeUpcharge: 7000,
    supportsCustomization: true,
    servingNote: 'Đá · Trái cây tươi',
    description: 'Hồng trà ủ mới mỗi ngày cùng miếng đào giòn, vải thiều mọng nước và lá bạc hà mát lạnh.',
    tastingNotes: 'Đào chín, vải thanh ngọt, trà dịu',
    featured: true,
    popularRank: 3,
  },
  {
    id: 'tra-oolong-chanh-day',
    name: 'Trà Ô Long Chanh Dây Vàng',
    category: 'tea_juice',
    categoryLabel: 'Trà & Nước ép',
    price: 36000,
    sizeUpcharge: 7000,
    supportsCustomization: true,
    servingNote: 'Đá · Thanh mát',
    description: 'Trà ô long hậu ngọt dịu kết hợp cốt chanh dây tươi chua nhẹ, giải khát cho buổi trưa Hưng Phú.',
    tastingNotes: 'Chanh dây thơm, trà ô long thanh',
    popularRank: 7,
  },
  {
    id: 'nuoc-ep-cam-carot',
    name: 'Nước Ép Cam Tươi & Chanh Dây',
    category: 'tea_juice',
    categoryLabel: 'Trà & Nước ép',
    price: 42000,
    sizeUpcharge: 8000,
    supportsCustomization: true,
    servingNote: 'Ép tươi · Không chất bảo quản',
    description: 'Ép trực tiếp khi khách gọi từ cam sành mọng nước và chanh dây, giàu vitamin tự nhiên.',
    tastingNotes: 'Cam tươi, chua ngọt cân bằng',
    popularRank: 8,
  },
  {
    id: 'matcha-latte',
    name: 'Matcha Sữa Yến Mạch Đá Xay',
    category: 'blended',
    categoryLabel: 'Đá xay & Sữa',
    price: 46000,
    sizeUpcharge: 8000,
    supportsCustomization: true,
    servingNote: 'Đá xay · Thân thiện gia đình',
    description: 'Bột trà xanh Nhật Bản xay mịn cùng sữa thơm ngậy, ít chát, được cả nhóm bạn trẻ và bé yêu thích.',
    tastingNotes: 'Trà xanh tươi, hậu béo mượt',
    popularRank: 9,
  },
  {
    id: 'ca-phe-da-xay',
    name: 'Cà phê Hạnh Nhân Đá Xay',
    category: 'blended',
    categoryLabel: 'Đá xay & Sữa',
    price: 48000,
    sizeUpcharge: 8000,
    supportsCustomization: true,
    servingNote: 'Đá xay · Kem tươi',
    description: 'Cà phê espresso xay nhuyễn cùng siro hạnh nhân rang và lớp kem tươi mịn nhẹ trên mặt.',
    tastingNotes: 'Hạnh nhân bùi, espresso dịu',
    popularRank: 10,
  },
  {
    id: 'croissant-bo',
    name: 'Croissant Bơ Pháp Nướng Nóng',
    category: 'pastry',
    categoryLabel: 'Bánh & Ăn nhẹ',
    price: 32000,
    sizeUpcharge: 0,
    supportsCustomization: false,
    servingNote: 'Nướng giòn khi phục vụ',
    description: 'Vỏ bánh ngàn lớp vàng giòn thơm mùi bơ lạt, dùng kèm cà phê sữa đá hoặc espresso sáng sớm.',
    tastingNotes: 'Bơ thơm, giòn xốp nhẹ',
    popularRank: 11,
  },
  {
    id: 'tiramisu-espresso',
    name: 'Tiramisu Cà phê & Ăn Nhẹ Đêm',
    category: 'pastry',
    categoryLabel: 'Bánh & Ăn nhẹ',
    price: 45000,
    sizeUpcharge: 0,
    supportsCustomization: false,
    servingNote: 'Phục vụ cả ngày & đêm 24h',
    description: 'Lớp kem mascarpone béo mịn thấm vị espresso 1% Coffee và bột cacao nguyên chất.',
    tastingNotes: 'Mascarpone, cacao, espresso',
    popularRank: 12,
  },
];

export const RHYTHM_SLOTS: RhythmSlot[] = [
  {
    id: 'morning',
    hours: '06:00 – 11:00',
    label: 'Sáng sớm',
    headline: 'Nắng sớm xuyên qua gạch bông gió & ly cà phê đầu ngày',
    description:
      'Khu sân vườn thoáng gió đón nắng mai tại góc Lý Thái Tổ – Hoàng Văn Thái. Khách địa phương, nhân viên văn phòng và gia đình ghé thưởng thức cà phê phin, nước ép tươi cùng bánh nướng nóng.',
    highlights: [
      'Bãi đậu ô tô và xe máy rộng ngay mặt tiền đường Lý Thái Tổ',
      'Cà phê rang mới, nước ép tươi và điểm tâm sẵn sàng từ sớm',
      'Không khí mát lành giữa mảng xanh KDC Đô Thị Mới Hưng Phú',
    ],
    recommendedDrink: 'Cà phê Sữa Đá 1% & Croissant Bơ',
    image: CAFE_INFO.images.gardenFamily,
    imageAlt: 'Không gian sân vườn rợp bóng cây buổi sáng tại 1% Coffee Cần Thơ',
  },
  {
    id: 'daytime',
    hours: '11:00 – 17:00',
    label: 'Làm việc',
    headline: 'Khoảng nghỉ trưa yên tĩnh & góc làm việc năng suất',
    description:
      'Khu vực mái che gỗ kết hợp tường gạch bông gió giúp không gian luôn dịu mát vào giờ trưa Cần Thơ. Bàn lớn, ổ cắm đầy đủ và đường truyền wifi ổn định cho freelancer, nhóm họp và sinh viên.',
    highlights: [
      'Bàn gỗ rộng phù hợp họp nhóm 4 – 10 người hoặc làm việc cá nhân',
      'Wifi tốc độ cao và ổ cắm điện bố trí dọc theo khu vực ngồi',
      'Thực đơn trà trái cây và nước ép tươi giúp giải nhiệt tức thì',
    ],
    recommendedDrink: 'Trà Đào Vải Nhiệt Đới · Espresso Tonic',
    image: CAFE_INFO.images.heroPavilion,
    imageAlt: 'Không gian mái thép gỗ thoáng gió tại 1% Coffee Hưng Phú',
  },
  {
    id: 'evening',
    hours: '17:00 – 22:00',
    label: 'Gia đình & Sự kiện',
    headline: 'Điểm hẹn gia đình, khu trải nghiệm Giggle Farm & offline cộng đồng',
    description:
      'Buổi chiều và tối là lúc khuôn viên rộng lớn của 1% Coffee sôi động nhất: các gia đình đưa trẻ nhỏ vui chơi gần gũi thiên nhiên, nhóm bạn tụ họp, cùng các chương trình giao lưu CLB và trưng bày lái thử xe.',
    highlights: [
      'Khuôn viên mở rộng rãi, thân thiện cho gia đình có trẻ nhỏ vui chơi',
      'Thường xuyên tổ chức sự kiện lái thử xe, trưng bày thương hiệu và offline CLB',
      'Ánh đèn vàng ấm áp tạo không khí thư giãn trọn vẹn cuối tuần',
    ],
    recommendedDrink: 'Cà phê Muối 1% · Matcha Sữa Yến Mạch',
    image: CAFE_INFO.images.gardenFamily,
    imageAlt: 'Khu vực sân vườn rộng rãi dành cho gia đình và nhóm bạn tại 1% Coffee',
  },
  {
    id: 'latenight',
    hours: '22:00 – 06:00',
    label: 'Xuyên đêm 24h',
    headline: 'Ánh đèn vàng 24/24 cho những giờ chạy deadline và trò chuyện muộn',
    description:
      'Một trong số ít quán cà phê mở cửa 24/24 tại khu vực Hưng Phú – Cái Răng. Dù là 1 giờ sáng chạy dự án hay 4 giờ sáng đón bình minh trước chuyến đi xa, quầy pha chế 1% Coffee luôn sẵn sàng.',
    highlights: [
      'Phục vụ trọn vẹn đồ uống pha máy, trà và đồ ăn nhẹ suốt đêm',
      'Ánh sáng vàng dịu mắt, an ninh đảm bảo cùng chỗ giữ xe thuận tiện',
      'Không gian yên tĩnh tập trung cao độ cho sinh viên và người làm việc muộn',
    ],
    recommendedDrink: 'Cà phê Đen Truyền Thống · Tiramisu Espresso',
    image: CAFE_INFO.images.nightPavilion,
    imageAlt: 'Không gian 1% Coffee 24h ấm áp dưới ánh đèn vàng vào ban đêm',
  },
];

export const OPERATION_PILLARS: OperationPillar[] = [
  {
    index: '01.',
    title: 'Quán Cà Phê Mở Cửa 24/24',
    metric: 'Hoạt động không ngừng nghỉ · 7 ngày/tuần',
    description:
      'Đáp ứng mọi nhịp sống tại Cần Thơ — từ ly cà phê sáng sớm, buổi gặp đối tác ban ngày đến những đêm học tập và trò chuyện không giới hạn thời gian.',
  },
  {
    index: '02.',
    title: 'Mô Hình Không Gian Mở & Gia Đình',
    metric: 'Khuôn viên sân vườn rộng · Gần gũi thiên nhiên',
    description:
      'Kết hợp giữa kiến trúc thép đen – gạch bông gió thoáng đãng và khuôn viên sinh thái xanh mát (liên kết khu trải nghiệm Giggle Farm), phù hợp cho gia đình có trẻ nhỏ.',
  },
  {
    index: '03.',
    title: 'Địa Điểm Sự Kiện & Lái Thử Xe Cần Thơ',
    metric: 'Mặt tiền góc Lý Thái Tổ – Hoàng Văn Thái',
    description:
      'Sở hữu diện tích sân và bãi đỗ xe lớn gần GO! Cần Thơ, 1% Coffee thường xuyên đồng hành cùng các sự kiện trưng bày ô tô – xe máy, hội chợ cuối tuần và offline CLB.',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'pavilion-day',
    title: 'Mặt tiền Kiến trúc Khung Thép & Gạch Bông Gió',
    zone: 'Sân vườn mở & Mặt tiền',
    timeNote: 'Ban ngày · 08:00',
    caption:
      'Kiến trúc mở đón nắng sớm và gió trời tự nhiên tại góc ngã tư Lý Thái Tổ – Hoàng Văn Thái, KDC Hưng Phú.',
    src: CAFE_INFO.images.heroPavilion,
    alt: 'Không gian kiến trúc khung thép đen, gạch bông gió trắng và sân vườn xanh mát của 1% Coffee 24h tại Hưng Phú, Cần Thơ',
    objectPosition: 'object-[76%_50%]',
  },
  {
    id: 'pavilion-night',
    title: 'Không gian 24/24 dưới Ánh Đèn Vàng Ấm',
    zone: 'Sân sự kiện & Đêm 24h',
    timeNote: 'Xuyên đêm · 01:00',
    caption:
      'Điểm sáng 24/24 quen thuộc tại Hưng Phú cho những giờ chạy deadline, gặp gỡ khuya và các buổi giao lưu cộng đồng.',
    src: CAFE_INFO.images.nightPavilion,
    alt: 'Không gian 1% Coffee 24h ấm áp dưới ánh đèn vàng vào ban đêm',
    objectPosition: 'object-center',
  },
  {
    id: 'garden-family',
    title: 'Khu Sân Vườn Xanh & Gia Đình Cuối Tuần',
    zone: 'Khu gia đình',
    timeNote: 'Chiều mát · 17:00',
    caption:
      'Khuôn viên thoáng rộng nhiều bóng cây xanh, gần gũi thiên nhiên và thân thiện cho gia đình cùng trẻ nhỏ.',
    src: CAFE_INFO.images.gardenFamily,
    alt: 'Khu vực sân vườn rợp bóng cây dành cho gia đình và nhóm bạn tại 1% Coffee Cần Thơ',
    objectPosition: 'object-center',
  },
  {
    id: 'craft-coffee',
    title: 'Quầy Pha Chế Cà Phê Phin & Espresso 24h',
    zone: 'Cà phê Việt & Máy',
    timeNote: 'Rang xay mỗi ngày',
    caption:
      'Cà phê sữa đá truyền thống, cà phê muối kem béo và espresso chuẩn vị phục vụ liên tục cả ngày lẫn đêm.',
    src: CAFE_INFO.images.coffeeStudio,
    alt: 'Cà phê sữa đá, cà phê muối và espresso tại 1% Coffee Cần Thơ',
    objectPosition: 'object-center',
  },
  {
    id: 'craft-tea',
    title: 'Trà Trái Cây Nhiệt Đới & Nước Ép Tươi',
    zone: 'Trà & Nước ép',
    timeNote: 'Ép tươi tại quầy',
    caption:
      'Sự kết hợp thanh mát từ đào, vải, cam tươi và trà ủ lạnh giúp giải nhiệt tức thì giữa trưa Cần Thơ.',
    src: CAFE_INFO.images.teaJuiceStudio,
    alt: 'Trà đào vải nhiệt đới và nước ép cam tươi nguyên chất tại 1% Coffee',
    objectPosition: 'object-center',
  },
  {
    id: 'craft-pastry',
    title: 'Bánh Nướng Nóng & Món Ăn Nhẹ Đêm',
    zone: 'Bánh & Ăn nhẹ',
    timeNote: 'Nướng giòn khi phục vụ',
    caption:
      'Croissant bơ Pháp, tiramisu espresso và các món ăn nhẹ đồng hành từ bữa sáng đến ca làm việc khuya.',
    src: CAFE_INFO.images.pastryStudio,
    alt: 'Bánh croissant bơ nướng nóng và tiramisu cà phê tại 1% Coffee',
    objectPosition: 'object-center',
  },
];

export const SPACE_ZONES: SpaceZone[] = [
  {
    id: 'garden',
    index: '01',
    label: 'Sân vườn mở',
    hours: '06:00 – 11:00',
    capacity: '50+ chỗ ngồi thoáng gió',
    atmosphere: 'Nắng sớm & mảng xanh nhiệt đới',
    headline: 'Nắng sớm xuyên qua gạch bông gió & ly cà phê đầu ngày',
    description:
      'Khu sân vườn mở đón gió trời tại góc Lý Thái Tổ – Hoàng Văn Thái. Phù hợp để bắt đầu ngày mới nhẹ nhàng cùng cà phê phin, nước ép tươi và bánh nướng nóng.',
    highlights: [
      'Không gian xanh rộng thoáng ngay mặt tiền KDC Đô Thị Mới Hưng Phú',
      'Bãi đậu ô tô và xe máy miễn phí ngay trước khu sân vườn',
      'Ánh sáng tự nhiên dịu mát, lý tưởng cho buổi hẹn sáng và đọc sách',
    ],
    recommendedDrink: 'Cà phê Sữa Đá 1% & Croissant Bơ',
    image: CAFE_INFO.images.gardenFamily,
    imageAlt: 'Không gian sân vườn mở rợp bóng cây buổi sáng tại 1% Coffee Cần Thơ',
    galleryIndex: 2,
    objectPosition: 'object-center',
  },
  {
    id: 'work',
    index: '02',
    label: 'Góc làm việc 24h',
    hours: '11:00 – 17:00',
    capacity: 'Bàn dài & ổ cắm dọc khu ngồi',
    atmosphere: 'Mái thép gỗ mát mẻ · Wifi ổn định',
    headline: 'Khoảng nghỉ trưa yên tĩnh & góc làm việc năng suất xuyên ngày',
    description:
      'Khu mái che khung thép kết hợp tường gạch bông gió giữ nhiệt độ luôn dễ chịu vào buổi trưa Cần Thơ. Bàn gỗ rộng, ổ cắm bố trí thuận tiện cho freelancer, sinh viên và nhóm họp.',
    highlights: [
      'Bàn gỗ rộng phục vụ họp nhóm 4 – 10 người hoặc làm việc độc lập',
      'Wifi tốc độ cao, ổ cắm đầy đủ và ánh sáng tập trung dễ chịu',
      'Phục vụ trọn bộ cà phê máy, trà trái cây giải nhiệt và bánh ăn nhẹ',
    ],
    recommendedDrink: 'Trà Đào Vải Nhiệt Đới · Espresso Tonic',
    image: CAFE_INFO.images.heroPavilion,
    imageAlt: 'Khu mái thép gỗ thoáng gió dành cho làm việc và họp nhóm tại 1% Coffee Hưng Phú',
    galleryIndex: 0,
    objectPosition: 'object-[76%_50%]',
  },
  {
    id: 'family',
    index: '03',
    label: 'Khu gia đình',
    hours: '17:00 – 22:00',
    capacity: 'Khuôn viên rộng thân thiện trẻ nhỏ',
    atmosphere: 'Thư giãn cuối tuần & Giggle Farm',
    headline: 'Điểm hẹn gia đình gần gũi thiên nhiên giữa lòng Hưng Phú',
    description:
      'Buổi chiều mát là lúc các gia đình đưa trẻ nhỏ ghé vui chơi, dạo quanh khuôn viên xanh kết hợp trải nghiệm Giggle Farm trong khi phụ huynh nhâm nhi cà phê và trò chuyện thoải mái.',
    highlights: [
      'Lối đi rộng rãi, không gian thoáng an toàn cho gia đình có trẻ nhỏ',
      'Thực đơn đa dạng từ sữa tươi, matcha, đá xay đến bánh ngọt nhẹ',
      'Vị trí cách GO! Cần Thơ và Lotte Cinema chỉ 2 phút di chuyển',
    ],
    recommendedDrink: 'Cà phê Muối 1% · Matcha Sữa Yến Mạch',
    image: CAFE_INFO.images.gardenFamily,
    imageAlt: 'Khu vực sân vườn gia đình xanh mát cuối tuần tại 1% Coffee Cần Thơ',
    galleryIndex: 2,
    objectPosition: 'object-center',
  },
  {
    id: 'night-event',
    index: '04',
    label: 'Sân sự kiện & Đêm 24h',
    hours: '22:00 – 06:00',
    capacity: 'Sân lớn 150+ khách · Mở 24/24',
    atmosphere: 'Ánh đèn vàng hổ phách xuyên đêm',
    headline: 'Ánh đèn vàng 24/24 cho đêm chạy deadline & sự kiện cộng đồng',
    description:
      'Từ những buổi trưng bày, lái thử ô tô – xe máy, offline CLB đến những đêm 2 giờ sáng chạy dự án: quầy pha chế 1% Coffee luôn sáng đèn và sẵn sàng phục vụ xuyên suốt 24 giờ.',
    highlights: [
      'Mặt tiền góc ngã tư rộng rãi, thuận tiện tổ chức sự kiện và lái thử xe',
      'Phục vụ đầy đủ đồ uống pha máy, trà và đồ ăn nhẹ suốt khung giờ đêm',
      'An ninh đảm bảo, ánh đèn vàng dịu mắt và chỗ đậu xe thuận tiện 24/24',
    ],
    recommendedDrink: 'Cà phê Đen Truyền Thống · Tiramisu Espresso',
    image: CAFE_INFO.images.nightPavilion,
    imageAlt: 'Không gian 1% Coffee 24h sáng đèn vàng ấm áp vào ban đêm',
    galleryIndex: 1,
    objectPosition: 'object-center',
  },
];
