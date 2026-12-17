import type { AppData } from '../types/appData'
import locations from './locations.json'

const DAY = 24 * 60 * 60 * 1000

function daysAgo(days: number): string {
  return new Date(Date.now() - days * DAY).toISOString()
}

function dayFromNow(days: number): string {
  const date = new Date(Date.now() + days * DAY)
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

function atHour(days: number, hour: number): string {
  const date = new Date(Date.now() + days * DAY)
  date.setHours(hour, 0, 0, 0)
  return date.toISOString()
}

const DESCRIPTION =
  'Temiz kullanıldı, bakımları düzenli yapıldı. Takas düşünmüyorum. Detaylı bilgi için mesaj atabilirsiniz.'

const REJECT_REASON = 'Taklit ürün satışı kurallara aykırıdır.'

function demoPhotos(listingId: number, count: number): string[] {
  return Array.from(
    { length: count },
    (_, index) => `https://picsum.photos/seed/postora-${listingId}-${index + 1}/800/600`,
  )
}
export const seedData: AppData = {
  users: [
    { id: 1, fullName: 'Ahmet Yılmaz', email: 'user@postora.com', phone: '05321234567', cityId: 34, role: 'user', isActive: true, createdDate: '2024-03-12T10:00:00.000Z', password: '123456' },
    { id: 2, fullName: 'Elif Kaya', email: 'admin@postora.com', phone: '05331112233', cityId: 6, role: 'admin', isActive: true, createdDate: '2022-09-01T10:00:00.000Z', password: '123456' },
    { id: 3, fullName: 'Mehmet Demir', email: 'mehmet@postora.com', phone: '05447654321', cityId: 35, role: 'user', isActive: true, createdDate: '2023-06-20T10:00:00.000Z', password: '123456' },
    { id: 4, fullName: 'Zeynep Arslan', email: 'zeynep@postora.com', phone: '05059876543', cityId: 16, role: 'user', isActive: false, createdDate: '2025-01-15T10:00:00.000Z', password: '123456' },
  ],

  categories: [
    { id: 1, nameTr: 'Vasıta', nameEn: 'Vehicles', slug: 'vasita', icon: 'car', allowsOrder: false },
    { id: 2, nameTr: 'Emlak', nameEn: 'Real estate', slug: 'emlak', icon: 'house', allowsOrder: false },
    { id: 3, nameTr: 'Elektronik', nameEn: 'Electronics', slug: 'elektronik', icon: 'laptop', allowsOrder: true },
    { id: 4, nameTr: 'Ev ve yaşam', nameEn: 'Home & living', slug: 'ev-ve-yasam', icon: 'couch', allowsOrder: true },
    { id: 5, nameTr: 'Giyim', nameEn: 'Clothing', slug: 'giyim', icon: 'shirt', allowsOrder: true },
    { id: 6, nameTr: 'Spor ve hobi', nameEn: 'Sports & hobbies', slug: 'spor-ve-hobi', icon: 'bicycle', allowsOrder: true },
  ],

  subcategories: [
    { id: 1, categoryId: 1, nameTr: 'Otomobil', nameEn: 'Cars', slug: 'otomobil' },
    { id: 2, categoryId: 1, nameTr: 'Motosiklet', nameEn: 'Motorcycles', slug: 'motosiklet' },
    { id: 3, categoryId: 1, nameTr: 'Arazi, SUV ve pickup', nameEn: 'Off-road, SUV & pickup', slug: 'arazi-suv' },
    { id: 4, categoryId: 1, nameTr: 'Ticari araç', nameEn: 'Commercial vehicles', slug: 'ticari-arac' },
    { id: 5, categoryId: 2, nameTr: 'Kiralık konut', nameEn: 'Homes for rent', slug: 'kiralik-konut' },
    { id: 6, categoryId: 2, nameTr: 'Satılık konut', nameEn: 'Homes for sale', slug: 'satilik-konut' },
    { id: 7, categoryId: 2, nameTr: 'İşyeri', nameEn: 'Commercial property', slug: 'isyeri' },
    { id: 8, categoryId: 2, nameTr: 'Arsa', nameEn: 'Land', slug: 'arsa' },
    { id: 9, categoryId: 3, nameTr: 'Bilgisayar', nameEn: 'Computers', slug: 'bilgisayar' },
    { id: 10, categoryId: 3, nameTr: 'Cep telefonu', nameEn: 'Mobile phones', slug: 'cep-telefonu' },
    { id: 11, categoryId: 3, nameTr: 'Tablet', nameEn: 'Tablets', slug: 'tablet' },
    { id: 12, categoryId: 3, nameTr: 'Fotoğraf ve kamera', nameEn: 'Cameras', slug: 'fotograf-kamera' },
    { id: 13, categoryId: 3, nameTr: 'Oyun ve konsol', nameEn: 'Gaming & consoles', slug: 'oyun-konsol' },
    { id: 14, categoryId: 3, nameTr: 'TV ve ses sistemi', nameEn: 'TV & audio', slug: 'tv-ses' },
    { id: 15, categoryId: 4, nameTr: 'Mobilya', nameEn: 'Furniture', slug: 'mobilya' },
    { id: 16, categoryId: 4, nameTr: 'Beyaz eşya', nameEn: 'Home appliances', slug: 'beyaz-esya' },
    { id: 17, categoryId: 4, nameTr: 'Dekorasyon', nameEn: 'Decoration', slug: 'dekorasyon' },
    { id: 18, categoryId: 4, nameTr: 'Mutfak', nameEn: 'Kitchen', slug: 'mutfak' },
    { id: 19, categoryId: 5, nameTr: 'Kadın giyim', nameEn: "Women's clothing", slug: 'kadin-giyim' },
    { id: 20, categoryId: 5, nameTr: 'Erkek giyim', nameEn: "Men's clothing", slug: 'erkek-giyim' },
    { id: 21, categoryId: 5, nameTr: 'Ayakkabı', nameEn: 'Shoes', slug: 'ayakkabi' },
    { id: 22, categoryId: 5, nameTr: 'Saat ve aksesuar', nameEn: 'Watches & accessories', slug: 'saat-aksesuar' },
    { id: 23, categoryId: 6, nameTr: 'Bisiklet', nameEn: 'Bicycles', slug: 'bisiklet' },
    { id: 24, categoryId: 6, nameTr: 'Kamp ve outdoor', nameEn: 'Camping & outdoor', slug: 'kamp-outdoor' },
    { id: 25, categoryId: 6, nameTr: 'Müzik aletleri', nameEn: 'Musical instruments', slug: 'muzik-aletleri' },
    { id: 26, categoryId: 6, nameTr: 'Fitness', nameEn: 'Fitness', slug: 'fitness' },
  ],

  cities: locations.cities,
  districts: locations.districts,

  listings: [
    { id: 1, title: 'Renault Clio 1.0 TCe Joy, hatasız boyasız', description: DESCRIPTION, price: 685000, categoryId: 1, subcategoryId: 1, cityId: 35, districtId: 1448, ownerId: 3, photos: demoPhotos(1, 4), status: 'approved', createdDate: daysAgo(0), updatedDate: daysAgo(0) },
    { id: 2, title: 'Kadıköy merkezde kiralık 2+1 daire', description: DESCRIPTION, price: 17500, categoryId: 2, subcategoryId: 5, cityId: 34, districtId: 1421, ownerId: 1, photos: demoPhotos(2, 4), status: 'approved', createdDate: daysAgo(0), updatedDate: daysAgo(0) },
    { id: 3, title: 'MacBook Air M2, 256 GB, kutulu', description: DESCRIPTION, price: 32000, categoryId: 3, subcategoryId: 9, cityId: 6, districtId: 1231, ownerId: 3, photos: [], status: 'approved', createdDate: daysAgo(1), updatedDate: daysAgo(1) },
    { id: 4, title: 'L koltuk takımı, 1 yıllık', description: DESCRIPTION, price: 14750, categoryId: 4, subcategoryId: 15, cityId: 16, districtId: 1829, ownerId: 1, photos: [], status: 'approved', createdDate: daysAgo(2), updatedDate: daysAgo(2) },
    { id: 5, title: 'Trek Marlin 5 dağ bisikleti', description: DESCRIPTION, price: 18900, categoryId: 6, subcategoryId: 23, cityId: 7, districtId: 2038, ownerId: 3, photos: [], status: 'approved', createdDate: daysAgo(3), updatedDate: daysAgo(3) },
    { id: 6, title: 'iPhone 15, 128 GB, garantili', description: DESCRIPTION, price: 41500, categoryId: 3, subcategoryId: 10, cityId: 34, districtId: 1183, ownerId: 1, photos: [], status: 'approved', createdDate: daysAgo(3), updatedDate: daysAgo(3) },
    { id: 7, title: 'Sahibinden satılık 3+1 daire', description: DESCRIPTION, price: 3450000, categoryId: 2, subcategoryId: 6, cityId: 26, districtId: 2047, ownerId: 3, photos: [], status: 'approved', createdDate: daysAgo(4), updatedDate: daysAgo(4) },
    { id: 8, title: 'Kışlık kaban, M beden, az giyildi', description: DESCRIPTION, price: 1200, categoryId: 5, subcategoryId: 19, cityId: 42, districtId: 1839, ownerId: 1, photos: [], status: 'approved', createdDate: daysAgo(5), updatedDate: daysAgo(5) },
    { id: 9, title: 'Samsung Galaxy Tab S9, kalemli', description: DESCRIPTION, price: 14500, categoryId: 3, subcategoryId: 11, cityId: 35, districtId: 1203, ownerId: 1, photos: [], status: 'pending', createdDate: daysAgo(0), updatedDate: daysAgo(0) },
    { id: 10, title: 'Replika kol saati', description: DESCRIPTION, price: 2500, categoryId: 5, subcategoryId: 22, cityId: 16, districtId: 1832, ownerId: 3, photos: [], status: 'rejected', rejectReason: REJECT_REASON, createdDate: daysAgo(2), updatedDate: daysAgo(1) },
    { id: 11, title: 'Ahşap çalışma masası', description: DESCRIPTION, price: 3200, categoryId: 4, subcategoryId: 15, cityId: 6, districtId: 1723, ownerId: 1, photos: [], status: 'draft', createdDate: daysAgo(1), updatedDate: daysAgo(1) },
    { id: 12, title: 'Canon EOS 250D fotoğraf makinesi', description: DESCRIPTION, price: 19500, categoryId: 3, subcategoryId: 12, cityId: 34, districtId: 1708, ownerId: 3, photos: [], status: 'archived', createdDate: daysAgo(20), updatedDate: daysAgo(6) },
    { id: 13, title: 'Volkswagen Golf 1.5 TSI, 2021 model', description: DESCRIPTION, price: 1450000, categoryId: 1, subcategoryId: 1, cityId: 34, districtId: 2049, ownerId: 3, photos: [], status: 'approved', createdDate: daysAgo(6), updatedDate: daysAgo(6) },
    { id: 14, title: 'Honda PCX 125 motosiklet', description: DESCRIPTION, price: 98000, categoryId: 1, subcategoryId: 2, cityId: 7, districtId: 2039, ownerId: 1, photos: [], status: 'approved', createdDate: daysAgo(7), updatedDate: daysAgo(7) },
    { id: 15, title: 'Çankaya kiralık 1+1 eşyalı daire', description: DESCRIPTION, price: 13000, categoryId: 2, subcategoryId: 5, cityId: 6, districtId: 1231, ownerId: 3, photos: [], status: 'approved', createdDate: daysAgo(6), updatedDate: daysAgo(6) },
    { id: 16, title: 'Denize yakın satılık 2+1 daire', description: DESCRIPTION, price: 4250000, categoryId: 2, subcategoryId: 6, cityId: 7, districtId: 2038, ownerId: 1, photos: [], status: 'approved', createdDate: daysAgo(9), updatedDate: daysAgo(9) },
    { id: 17, title: 'PlayStation 5, iki kollu', description: DESCRIPTION, price: 21500, categoryId: 3, subcategoryId: 13, cityId: 35, districtId: 1819, ownerId: 1, photos: [], status: 'approved', createdDate: daysAgo(7), updatedDate: daysAgo(7) },
    { id: 18, title: 'Samsung 55 inç 4K akıllı televizyon', description: DESCRIPTION, price: 17900, categoryId: 3, subcategoryId: 14, cityId: 16, districtId: 1829, ownerId: 3, photos: [], status: 'approved', createdDate: daysAgo(8), updatedDate: daysAgo(8) },
    { id: 19, title: 'Altı kişilik yemek masası takımı', description: DESCRIPTION, price: 9800, categoryId: 4, subcategoryId: 15, cityId: 6, districtId: 1745, ownerId: 3, photos: [], status: 'approved', createdDate: daysAgo(10), updatedDate: daysAgo(10) },
    { id: 20, title: 'Bosch bulaşık makinesi, A++', description: DESCRIPTION, price: 11250, categoryId: 4, subcategoryId: 16, cityId: 34, districtId: 1663, ownerId: 1, photos: [], status: 'approved', createdDate: daysAgo(11), updatedDate: daysAgo(11) },
    { id: 21, title: 'Deri ceket, L beden', description: DESCRIPTION, price: 2400, categoryId: 5, subcategoryId: 20, cityId: 34, districtId: 1421, ownerId: 3, photos: [], status: 'approved', createdDate: daysAgo(8), updatedDate: daysAgo(8) },
    { id: 22, title: 'Spor ayakkabı, 42 numara, sıfır', description: DESCRIPTION, price: 1750, categoryId: 5, subcategoryId: 21, cityId: 26, districtId: 2046, ownerId: 1, photos: [], status: 'approved', createdDate: daysAgo(12), updatedDate: daysAgo(12) },
    { id: 23, title: 'Dört kişilik kamp çadırı', description: DESCRIPTION, price: 3600, categoryId: 6, subcategoryId: 24, cityId: 42, districtId: 1827, ownerId: 3, photos: [], status: 'approved', createdDate: daysAgo(13), updatedDate: daysAgo(13) },
    { id: 24, title: 'Akustik gitar, kılıfıyla', description: DESCRIPTION, price: 4900, categoryId: 6, subcategoryId: 25, cityId: 35, districtId: 1448, ownerId: 1, photos: [], status: 'approved', createdDate: daysAgo(14), updatedDate: daysAgo(14) },
    { id: 25, title: 'Kablosuz kulaklık, kutusunda', description: DESCRIPTION, price: 2900, categoryId: 3, subcategoryId: 14, cityId: 35, districtId: 1448, ownerId: 3, photos: [], status: 'sold', createdDate: daysAgo(30), updatedDate: daysAgo(20) },
    { id: 26, title: 'Ahşap kitaplık, beş raflı', description: DESCRIPTION, price: 1800, categoryId: 4, subcategoryId: 15, cityId: 35, districtId: 1448, ownerId: 3, photos: [], status: 'sold', createdDate: daysAgo(28), updatedDate: daysAgo(15) },
    { id: 27, title: 'Koşu bandı, katlanabilir', description: DESCRIPTION, price: 8500, categoryId: 6, subcategoryId: 26, cityId: 35, districtId: 1448, ownerId: 3, photos: [], status: 'sold', createdDate: daysAgo(18), updatedDate: daysAgo(5) },
  ],
  
  favorites: [
    { userId: 1, listingId: 3 },
    { userId: 1, listingId: 5 },
  ],

  orders: [
    { id: 1, listingId: 3, buyerId: 1, sellerId: 3, price: 32000, status: 'pending', delivery: { method: 'shipping', fullName: 'Ahmet Yılmaz', phone: '05321234567', cityId: 34, districtId: 1421, address: 'Caferağa Mah. Moda Cad. No: 12 Daire: 4', note: '' }, createdDate: daysAgo(0), updatedDate: daysAgo(0) },
    { id: 2, listingId: 6, buyerId: 3, sellerId: 1, price: 41500, status: 'approved', delivery: { method: 'shipping', fullName: 'Mehmet Demir', phone: '05447654321', cityId: 35, districtId: 1448, address: 'Bostanlı Mah. Cemal Gürsel Cad. No: 210 Daire: 7', note: 'Akşam 18.00 sonrası teslim edilirse sevinirim.' }, createdDate: daysAgo(2), updatedDate: daysAgo(1) },
    { id: 3, listingId: 4, buyerId: 3, sellerId: 1, price: 14750, status: 'cancelled', delivery: { method: 'pickup', fullName: 'Mehmet Demir', phone: '05447654321', cityId: null, districtId: null, address: '', note: 'Hafta sonu gelip alabilirim.' }, createdDate: daysAgo(2), updatedDate: daysAgo(2) },
    { id: 4, listingId: 25, buyerId: 1, sellerId: 3, price: 2900, status: 'approved', delivery: { method: 'pickup', fullName: 'Ahmet Yılmaz', phone: '05321234567', cityId: null, districtId: null, address: '', note: '' }, createdDate: daysAgo(21), updatedDate: daysAgo(20) },
    { id: 5, listingId: 26, buyerId: 4, sellerId: 3, price: 1800, status: 'approved', delivery: { method: 'pickup', fullName: 'Zeynep Arslan', phone: '05059876543', cityId: null, districtId: null, address: '', note: '' }, createdDate: daysAgo(16), updatedDate: daysAgo(15) },
    { id: 6, listingId: 27, buyerId: 1, sellerId: 3, price: 8500, status: 'approved', delivery: { method: 'pickup', fullName: 'Ahmet Yılmaz', phone: '05321234567', cityId: null, districtId: null, address: '', note: '' }, createdDate: daysAgo(6), updatedDate: daysAgo(5) },
  ],

  notifications: [
    { id: 1, userId: 3, type: 'listingRejected', listingId: 10, note: REJECT_REASON, isRead: false, createdDate: daysAgo(1) },
    { id: 2, userId: 1, type: 'listingApproved', listingId: 2, isRead: true, createdDate: daysAgo(0) },
    { id: 3, userId: 3, type: 'orderReceived', listingId: 3, orderId: 1, isRead: false, createdDate: daysAgo(0) },
    { id: 4, userId: 3, type: 'orderApproved', listingId: 6, orderId: 2, isRead: false, createdDate: daysAgo(1) },
    { id: 5, userId: 1, type: 'orderReceived', listingId: 6, orderId: 2, isRead: true, createdDate: daysAgo(2) },
  ],

  auditLogs: [
    { id: 1, actorId: 1, action: 'listingSubmitted', targetType: 'listing', targetId: 9, createdDate: daysAgo(0) },
    { id: 2, actorId: 2, action: 'listingApproved', targetType: 'listing', targetId: 2, createdDate: daysAgo(0) },
    { id: 3, actorId: 2, action: 'listingRejected', targetType: 'listing', targetId: 10, note: REJECT_REASON, createdDate: daysAgo(1) },
    { id: 4, actorId: 3, action: 'listingArchived', targetType: 'listing', targetId: 12, createdDate: daysAgo(6) },
    { id: 5, actorId: 1, action: 'orderCreated', targetType: 'order', targetId: 1, createdDate: daysAgo(0) },
    { id: 6, actorId: 2, action: 'orderApproved', targetType: 'order', targetId: 2, createdDate: daysAgo(1) },
    { id: 7, actorId: 2, action: 'userDeactivated', targetType: 'user', targetId: 4, createdDate: daysAgo(3) },
  ],

    conversations: [
    { id: 1, listingId: 5, buyerId: 1, sellerId: 3, createdDate: daysAgo(2) },
    { id: 2, listingId: 17, buyerId: 3, sellerId: 1, createdDate: daysAgo(1) },
    {
      id: 3,
      listingId: 1,
      buyerId: 1,
      sellerId: 3,
      availability: { startDate: dayFromNow(0), endDate: dayFromNow(5), startHour: 10, endHour: 18 },
      createdDate: daysAgo(4),
    },
  ],

  messages: [
    { id: 1, conversationId: 1, senderId: 1, text: 'Merhaba, bisiklet hâlâ satılık mı?', isRead: true, createdDate: daysAgo(2) },
    { id: 2, conversationId: 1, senderId: 3, text: 'Merhaba, evet satılık.', isRead: true, createdDate: daysAgo(1.9) },
    { id: 3, conversationId: 1, senderId: 1, text: '', offer: { price: 16000, status: 'countered' }, isRead: true, createdDate: daysAgo(1.8) },
    { id: 4, conversationId: 1, senderId: 3, text: '', offer: { price: 17500, status: 'pending' }, isRead: false, createdDate: daysAgo(1.7) },
    { id: 5, conversationId: 2, senderId: 3, text: 'Kargo ile gönderiyor musunuz?', isRead: false, createdDate: daysAgo(1) },
    { id: 6, conversationId: 2, senderId: 3, text: '', offer: { price: 19000, status: 'pending' }, isRead: false, createdDate: daysAgo(0.9) },
    { id: 7, conversationId: 3, senderId: 1, text: 'Merhaba, arabayı görmeye gelebilir miyim?', isRead: true, createdDate: daysAgo(4) },
    { id: 8, conversationId: 3, senderId: 3, text: 'Tabii, uygun olduğum tarihleri ekledim.', isRead: true, createdDate: daysAgo(3.9) },
  ],

  appointments: [
    { id: 1, conversationId: 3, listingId: 1, buyerId: 1, sellerId: 3, date: atHour(-2, 11), status: 'scheduled', reminderSent: true, createdDate: daysAgo(4) },
    { id: 2, conversationId: 3, listingId: 1, buyerId: 1, sellerId: 3, date: atHour(3, 14), status: 'scheduled', reminderSent: false, createdDate: daysAgo(1) },
  ],

  reviews: [
    { id: 1, orderId: 4, listingId: 25, reviewerId: 1, sellerId: 3, rating: 5, text: 'Ürün anlatıldığı gibiydi, teslimat da çok hızlı oldu. Teşekkürler.', createdDate: daysAgo(19) },
    { id: 2, orderId: 5, listingId: 26, reviewerId: 4, sellerId: 3, rating: 4, text: 'Kitaplık sağlam, rafta küçük bir çizik vardı ama satıcı önceden söylemişti.', createdDate: daysAgo(14) },
  ],
}
