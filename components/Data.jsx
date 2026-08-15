// Mock data layer. Structured so it can be swapped for real API/DB calls later:
// e.g. replace getProducts() body with `await fetch('/api/products')`.

export const CATEGORIES = [
  { id: 'smartphones', icon: 'phone', label: { ru: 'Смартфоны', en: 'Smartphones', uz: 'Smartfonlar' } },
  { id: 'laptops', icon: 'laptop', label: { ru: 'Ноутбуки', en: 'Laptops', uz: 'Noutbuklar' } },
  { id: 'audio', icon: 'headphones', label: { ru: 'Наушники и звук', en: 'Audio', uz: 'Quloqchinlar' } },
  { id: 'tv', icon: 'tv', label: { ru: 'Телевизоры', en: 'TVs', uz: 'Televizorlar' } },
  { id: 'watches', icon: 'watch', label: { ru: 'Часы', en: 'Watches', uz: 'Soatlar' } },
  { id: 'cameras', icon: 'camera', label: { ru: 'Камеры', en: 'Cameras', uz: 'Kameralar' } },
  { id: 'gaming', icon: 'gamepad', label: { ru: 'Игры и консоли', en: 'Gaming', uz: 'O‘yinlar' } },
  { id: 'appliances', icon: 'blender', label: { ru: 'Техника для дома', en: 'Appliances', uz: 'Maishiy texnika' } }
];

export const STORES = [
  { id: 'technomart', name: 'Technomart', color: '#00E5A8' },
  { id: 'mediapark', name: 'Mediapark', color: '#7B61FF' },
  { id: 'asaxiy', name: 'Asaxiy', color: '#FFB020' },
  { id: 'olcha', name: 'Olcha', color: '#FF5470' },
  { id: 'texnomag', name: 'Texnomag', color: '#3AA0FF' }
];

function img(id, w = 800) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
}

function genHistory(base) {
  // deterministic pseudo price history over 90 days
  const points = [];
  let price = Math.round(base * 1.18);
  let seed = base % 97;
  for (let i = 0; i < 13; i++) {
    seed = (seed * 17 + 11) % 97;
    const drift = ((seed / 97) - 0.55) * 0.06;
    price = Math.round(price * (1 + drift));
    if (i === 12) price = base;
    points.push({ week: i, price: Math.max(price, Math.round(base * 0.9)) });
  }
  points[points.length - 1].price = base;
  return points;
}

function genOffers(basePrice) {
  const shuffled = [...STORES].sort(() => 0.5 - Math.random());
  const count = 3 + (basePrice % 3);
  return shuffled.slice(0, count).map((s, i) => {
    const variance = 1 + (((basePrice + i * 37) % 15) - 7) / 100;
    const price = Math.round((basePrice * variance) / 1000) * 1000;
    return {
      store: s.id,
      storeName: s.name,
      color: s.color,
      price,
      inStock: (basePrice + i) % 9 !== 0,
      delivery: ['1-2 дня', '2-4 дня', 'сегодня', '3-5 дней'][(basePrice + i) % 4],
      url: '#'
    };
  }).sort((a, b) => a.price - b.price);
}

const RAW_PRODUCTS = [
  {
    id: 'p1', category: 'smartphones', brand: 'Nova',
    title: { ru: 'Nova X13 Pro 256GB', en: 'Nova X13 Pro 256GB', uz: 'Nova X13 Pro 256GB' },
    basePrice: 8990000, rating: 4.8, reviews: 342,
    image: img('photo-1511707171634-5f897ff02aa9'),
    gallery: [img('photo-1511707171634-5f897ff02aa9'), img('photo-1592286927505-1def25115558'), img('photo-1580910051074-3eb694886505')],
    specs: { ru: { 'Экран': '6.7" AMOLED 120Hz', 'Память': '256GB / 12GB RAM', 'Камера': '50MP + 12MP + 8MP', 'Батарея': '5000 мАч', 'Процессор': 'Snapdragon 8 Gen 3' },
      en: { 'Screen': '6.7" AMOLED 120Hz', 'Storage': '256GB / 12GB RAM', 'Camera': '50MP + 12MP + 8MP', 'Battery': '5000 mAh', 'Chipset': 'Snapdragon 8 Gen 3' },
      uz: { 'Ekran': '6.7" AMOLED 120Hz', 'Xotira': '256GB / 12GB RAM', 'Kamera': '50MP + 12MP + 8MP', 'Batareya': '5000 mAh', 'Protsessor': 'Snapdragon 8 Gen 3' } },
    discount: 12
  },
  {
    id: 'p2', category: 'smartphones', brand: 'Orion',
    title: { ru: 'Orion S5 128GB', en: 'Orion S5 128GB', uz: 'Orion S5 128GB' },
    basePrice: 3450000, rating: 4.5, reviews: 210,
    image: img('photo-1592750475338-74b7b21085ab'),
    gallery: [img('photo-1592750475338-74b7b21085ab'), img('photo-1598327105666-5b89351aff97'), img('photo-1511707171634-5f897ff02aa9')],
    specs: { ru: { 'Экран': '6.1" IPS 90Hz', 'Память': '128GB / 8GB RAM', 'Камера': '48MP + 8MP', 'Батарея': '4500 мАч', 'Процессор': 'Snapdragon 6' },
      en: { 'Screen': '6.1" IPS 90Hz', 'Storage': '128GB / 8GB RAM', 'Camera': '48MP + 8MP', 'Battery': '4500 mAh', 'Chipset': 'Snapdragon 6' },
      uz: { 'Ekran': '6.1" IPS 90Hz', 'Xotira': '128GB / 8GB RAM', 'Kamera': '48MP + 8MP', 'Batareya': '4500 mAh', 'Protsessor': 'Snapdragon 6' } },
    discount: 8
  },
  {
    id: 'p3', category: 'smartphones', brand: 'Apple',
    title: { ru: 'iPhone 15 128GB', en: 'iPhone 15 128GB', uz: 'iPhone 15 128GB' },
    basePrice: 11200000, rating: 4.9, reviews: 890,
    image: img('photo-1592286927505-1def25115558'),
    gallery: [img('photo-1592286927505-1def25115558'), img('photo-1580910051074-3eb694886505'), img('photo-1511707171634-5f897ff02aa9')],
    specs: { ru: { 'Экран': '6.1" Super Retina XDR', 'Память': '128GB', 'Камера': '48MP + 12MP', 'Батарея': 'до 20ч видео', 'Процессор': 'A16 Bionic' },
      en: { 'Screen': '6.1" Super Retina XDR', 'Storage': '128GB', 'Camera': '48MP + 12MP', 'Battery': 'up to 20h video', 'Chipset': 'A16 Bionic' },
      uz: { 'Ekran': '6.1" Super Retina XDR', 'Xotira': '128GB', 'Kamera': '48MP + 12MP', 'Batareya': '20 soatgacha', 'Protsessor': 'A16 Bionic' } },
    discount: 0
  },
  {
    id: 'p4', category: 'smartphones', brand: 'Samsung',
    title: { ru: 'Galaxy A55 256GB', en: 'Galaxy A55 256GB', uz: 'Galaxy A55 256GB' },
    basePrice: 4990000, rating: 4.6, reviews: 411,
    image: img('photo-1610945415295-d9bbf067e59c'),
    gallery: [img('photo-1610945415295-d9bbf067e59c'), img('photo-1598327105666-5b89351aff97'), img('photo-1592750475338-74b7b21085ab')],
    specs: { ru: { 'Экран': '6.6" Super AMOLED', 'Память': '256GB / 8GB RAM', 'Камера': '50MP + 12MP + 5MP', 'Батарея': '5000 мАч', 'Процессор': 'Exynos 1480' },
      en: { 'Screen': '6.6" Super AMOLED', 'Storage': '256GB / 8GB RAM', 'Camera': '50MP + 12MP + 5MP', 'Battery': '5000 mAh', 'Chipset': 'Exynos 1480' },
      uz: { 'Ekran': '6.6" Super AMOLED', 'Xotira': '256GB / 8GB RAM', 'Kamera': '50MP + 12MP + 5MP', 'Batareya': '5000 mAh', 'Protsessor': 'Exynos 1480' } },
    discount: 15
  },
  {
    id: 'p5', category: 'laptops', brand: 'AeroBook',
    title: { ru: 'AeroBook Pro 14 M3', en: 'AeroBook Pro 14 M3', uz: 'AeroBook Pro 14 M3' },
    basePrice: 15800000, rating: 4.9, reviews: 156,
    image: img('photo-1517336714731-489689fd1ca8'),
    gallery: [img('photo-1517336714731-489689fd1ca8'), img('photo-1496181133206-80ce9b88a853'), img('photo-1541807084-5c52b6b3adef')],
    specs: { ru: { 'Экран': '14.2" Liquid Retina XDR', 'Память': '512GB SSD / 16GB RAM', 'Процессор': 'M3 Pro', 'Батарея': 'до 18ч', 'Вес': '1.6 кг' },
      en: { 'Screen': '14.2" Liquid Retina XDR', 'Storage': '512GB SSD / 16GB RAM', 'Chipset': 'M3 Pro', 'Battery': 'up to 18h', 'Weight': '1.6 kg' },
      uz: { 'Ekran': '14.2" Liquid Retina XDR', 'Xotira': '512GB SSD / 16GB RAM', 'Protsessor': 'M3 Pro', 'Batareya': '18 soatgacha', 'Og‘irligi': '1.6 kg' } },
    discount: 5
  },
  {
    id: 'p6', category: 'laptops', brand: 'ForgeTech',
    title: { ru: 'ForgeTech Strike 15 RTX', en: 'ForgeTech Strike 15 RTX', uz: 'ForgeTech Strike 15 RTX' },
    basePrice: 13400000, rating: 4.7, reviews: 98,
    image: img('photo-1496181133206-80ce9b88a853'),
    gallery: [img('photo-1496181133206-80ce9b88a853'), img('photo-1517336714731-489689fd1ca8'), img('photo-1587202372634-32705e3bf49c')],
    specs: { ru: { 'Экран': '15.6" QHD 165Hz', 'Память': '1TB SSD / 16GB RAM', 'Видеокарта': 'RTX 4060', 'Процессор': 'Ryzen 7 7840H', 'Вес': '2.1 кг' },
      en: { 'Screen': '15.6" QHD 165Hz', 'Storage': '1TB SSD / 16GB RAM', 'GPU': 'RTX 4060', 'Chipset': 'Ryzen 7 7840H', 'Weight': '2.1 kg' },
      uz: { 'Ekran': '15.6" QHD 165Hz', 'Xotira': '1TB SSD / 16GB RAM', 'Videokarta': 'RTX 4060', 'Protsessor': 'Ryzen 7 7840H', 'Og‘irligi': '2.1 kg' } },
    discount: 10
  },
  {
    id: 'p7', category: 'laptops', brand: 'Nimbus',
    title: { ru: 'Nimbus Air 13 Ultralight', en: 'Nimbus Air 13 Ultralight', uz: 'Nimbus Air 13 Ultralight' },
    basePrice: 7200000, rating: 4.4, reviews: 74,
    image: img('photo-1541807084-5c52b6b3adef'),
    gallery: [img('photo-1541807084-5c52b6b3adef'), img('photo-1517336714731-489689fd1ca8'), img('photo-1587202372634-32705e3bf49c')],
    specs: { ru: { 'Экран': '13.3" FHD IPS', 'Память': '512GB SSD / 8GB RAM', 'Процессор': 'Core i5-1240P', 'Батарея': 'до 12ч', 'Вес': '1.1 кг' },
      en: { 'Screen': '13.3" FHD IPS', 'Storage': '512GB SSD / 8GB RAM', 'Chipset': 'Core i5-1240P', 'Battery': 'up to 12h', 'Weight': '1.1 kg' },
      uz: { 'Ekran': '13.3" FHD IPS', 'Xotira': '512GB SSD / 8GB RAM', 'Protsessor': 'Core i5-1240P', 'Batareya': '12 soatgacha', 'Og‘irligi': '1.1 kg' } },
    discount: 0
  },
  {
    id: 'p8', category: 'audio', brand: 'Echo',
    title: { ru: 'Echo Pulse ANC Pro', en: 'Echo Pulse ANC Pro', uz: 'Echo Pulse ANC Pro' },
    basePrice: 1290000, rating: 4.7, reviews: 522,
    image: img('photo-1505740420928-5e560c06d30e'),
    gallery: [img('photo-1505740420928-5e560c06d30e'), img('photo-1546435770-a3e426bf472b'), img('photo-1484704849700-f032a568e944')],
    specs: { ru: { 'Тип': 'Накладные, ANC', 'Автономность': '40ч (с кейсом)', 'Bluetooth': '5.3', 'Вес': '250 г' },
      en: { 'Type': 'Over-ear, ANC', 'Battery life': '40h (with case)', 'Bluetooth': '5.3', 'Weight': '250 g' },
      uz: { 'Turi': 'Over-ear, ANC', 'Batareya': '40 soat (keys bilan)', 'Bluetooth': '5.3', 'Og‘irligi': '250 g' } },
    discount: 20
  },
  {
    id: 'p9', category: 'audio', brand: 'Buzzwave',
    title: { ru: 'Buzzwave Beans TWS', en: 'Buzzwave Beans TWS', uz: 'Buzzwave Beans TWS' },
    basePrice: 420000, rating: 4.3, reviews: 671,
    image: img('photo-1590658268037-6bf12165a8df'),
    gallery: [img('photo-1590658268037-6bf12165a8df'), img('photo-1484704849700-f032a568e944'), img('photo-1505740420928-5e560c06d30e')],
    specs: { ru: { 'Тип': 'Вкладыши TWS', 'Автономность': '24ч (с кейсом)', 'Bluetooth': '5.2', 'Защита': 'IPX4' },
      en: { 'Type': 'TWS in-ear', 'Battery life': '24h (with case)', 'Bluetooth': '5.2', 'Protection': 'IPX4' },
      uz: { 'Turi': 'TWS quloqchin', 'Batareya': '24 soat (keys bilan)', 'Bluetooth': '5.2', 'Himoya': 'IPX4' } },
    discount: 18
  },
  {
    id: 'p10', category: 'tv', brand: 'Vistara',
    title: { ru: 'Vistara 55" 4K QLED', en: 'Vistara 55" 4K QLED', uz: 'Vistara 55" 4K QLED' },
    basePrice: 6100000, rating: 4.6, reviews: 233,
    image: img('photo-1593359677879-a4bb92f829d1'),
    gallery: [img('photo-1593359677879-a4bb92f829d1'), img('photo-1546538915-b3f0f0b7e4a4'), img('photo-1601944179066-29786cb9d32a')],
    specs: { ru: { 'Диагональ': '55"', 'Разрешение': '4K QLED', 'Частота': '120Hz', 'Smart TV': 'Android TV' },
      en: { 'Screen size': '55"', 'Resolution': '4K QLED', 'Refresh rate': '120Hz', 'Smart TV': 'Android TV' },
      uz: { 'Diagonal': '55"', 'Ruxsat': '4K QLED', 'Chastota': '120Hz', 'Smart TV': 'Android TV' } },
    discount: 9
  },
  {
    id: 'p11', category: 'tv', brand: 'Solane',
    title: { ru: 'Solane 43" FHD Smart', en: 'Solane 43" FHD Smart', uz: 'Solane 43" FHD Smart' },
    basePrice: 2650000, rating: 4.2, reviews: 187,
    image: img('photo-1601944179066-29786cb9d32a'),
    gallery: [img('photo-1601944179066-29786cb9d32a'), img('photo-1593359677879-a4bb92f829d1'), img('photo-1546538915-b3f0f0b7e4a4')],
    specs: { ru: { 'Диагональ': '43"', 'Разрешение': 'Full HD', 'Частота': '60Hz', 'Smart TV': 'встроенный' },
      en: { 'Screen size': '43"', 'Resolution': 'Full HD', 'Refresh rate': '60Hz', 'Smart TV': 'built-in' },
      uz: { 'Diagonal': '43"', 'Ruxsat': 'Full HD', 'Chastota': '60Hz', 'Smart TV': 'ichki' } },
    discount: 0
  },
  {
    id: 'p12', category: 'watches', brand: 'Chronio',
    title: { ru: 'Chronio Fit 3 GPS', en: 'Chronio Fit 3 GPS', uz: 'Chronio Fit 3 GPS' },
    basePrice: 1850000, rating: 4.5, reviews: 302,
    image: img('photo-1523275335684-37898b6baf30'),
    gallery: [img('photo-1523275335684-37898b6baf30'), img('photo-1434493789847-2f02dc6ca35d'), img('photo-1508685096489-7aacd43bd3b1')],
    specs: { ru: { 'Экран': '1.9" AMOLED', 'GPS': 'есть', 'Автономность': 'до 10 дней', 'Защита': '5ATM' },
      en: { 'Screen': '1.9" AMOLED', 'GPS': 'yes', 'Battery life': 'up to 10 days', 'Protection': '5ATM' },
      uz: { 'Ekran': '1.9" AMOLED', 'GPS': 'bor', 'Batareya': '10 kungacha', 'Himoya': '5ATM' } },
    discount: 22
  },
  {
    id: 'p13', category: 'watches', brand: 'Apple',
    title: { ru: 'Apple Watch SE 40mm', en: 'Apple Watch SE 40mm', uz: 'Apple Watch SE 40mm' },
    basePrice: 3100000, rating: 4.8, reviews: 540,
    image: img('photo-1434493789847-2f02dc6ca35d'),
    gallery: [img('photo-1434493789847-2f02dc6ca35d'), img('photo-1523275335684-37898b6baf30'), img('photo-1508685096489-7aacd43bd3b1')],
    specs: { ru: { 'Экран': '40mm Retina', 'GPS': 'есть', 'Автономность': 'до 18ч', 'Защита': 'WR50' },
      en: { 'Screen': '40mm Retina', 'GPS': 'yes', 'Battery life': 'up to 18h', 'Protection': 'WR50' },
      uz: { 'Ekran': '40mm Retina', 'GPS': 'bor', 'Batareya': '18 soatgacha', 'Himoya': 'WR50' } },
    discount: 0
  },
  {
    id: 'p14', category: 'cameras', brand: 'Lumix',
    title: { ru: 'Lumix ZR6 Mirrorless', en: 'Lumix ZR6 Mirrorless', uz: 'Lumix ZR6 Mirrorless' },
    basePrice: 9800000, rating: 4.7, reviews: 88,
    image: img('photo-1516035069371-29a1b244cc32'),
    gallery: [img('photo-1516035069371-29a1b244cc32'), img('photo-1502920917128-1aa500764cbd'), img('photo-1495707902641-75cac588d2e9')],
    specs: { ru: { 'Матрица': '24.2MP APS-C', 'Видео': '4K 60fps', 'Стабилизация': '5-осевая', 'Байонет': 'RF' },
      en: { 'Sensor': '24.2MP APS-C', 'Video': '4K 60fps', 'Stabilization': '5-axis', 'Mount': 'RF' },
      uz: { 'Sensor': '24.2MP APS-C', 'Video': '4K 60fps', 'Stabilizatsiya': '5 o‘qli', 'Bayonet': 'RF' } },
    discount: 7
  },
  {
    id: 'p15', category: 'gaming', brand: 'PlayCore',
    title: { ru: 'PlayCore X 1TB', en: 'PlayCore X 1TB', uz: 'PlayCore X 1TB' },
    basePrice: 6700000, rating: 4.9, reviews: 640,
    image: img('photo-1606813907291-d86efa9b94db'),
    gallery: [img('photo-1606813907291-d86efa9b94db'), img('photo-1621259182978-fbf93132d53d'), img('photo-1580327344181-c1163234e5a0')],
    specs: { ru: { 'Память': '1TB SSD', 'Разрешение': 'до 4K 120fps', 'Контроллер': 'в комплекте', 'Онлайн': 'подписка отдельно' },
      en: { 'Storage': '1TB SSD', 'Resolution': 'up to 4K 120fps', 'Controller': 'included', 'Online': 'subscription separate' },
      uz: { 'Xotira': '1TB SSD', 'Ruxsat': '4K 120fps gacha', 'Kontroller': 'komplektda', 'Online': 'alohida obuna' } },
    discount: 4
  },
  {
    id: 'p16', category: 'appliances', brand: 'HomeLab',
    title: { ru: 'HomeLab RoboVac S9', en: 'HomeLab RoboVac S9', uz: 'HomeLab RoboVac S9' },
    basePrice: 2900000, rating: 4.4, reviews: 265,
    image: img('photo-1558317374-067fb5f30001'),
    gallery: [img('photo-1558317374-067fb5f30001'), img('photo-1584568694244-14fbdf83bd30'), img('photo-1610557892470-55d9e80c0bce')],
    specs: { ru: { 'Тип': 'Робот-пылесос', 'Мощность': '4000 Па', 'Навигация': 'LiDAR', 'Автономность': '150 мин' },
      en: { 'Type': 'Robot vacuum', 'Suction': '4000 Pa', 'Navigation': 'LiDAR', 'Battery life': '150 min' },
      uz: { 'Turi': 'Robot chang yutgich', 'Kuch': '4000 Pa', 'Navigatsiya': 'LiDAR', 'Batareya': '150 daqiqa' } },
    discount: 16
  },
  {
    id: 'p17', category: 'appliances', brand: 'BrewCraft',
    title: { ru: 'BrewCraft Auto Espresso', en: 'BrewCraft Auto Espresso', uz: 'BrewCraft Auto Espresso' },
    basePrice: 3750000, rating: 4.6, reviews: 152,
    image: img('photo-1495474472287-4d71bcdd2085'),
    gallery: [img('photo-1495474472287-4d71bcdd2085'), img('photo-1517701550927-30cf4ba1dba5'), img('photo-1517668808822-9ebb02f2a0e6')],
    specs: { ru: { 'Тип': 'Автоматическая кофемашина', 'Давление': '19 бар', 'Резервуар': '1.8л', 'Кофемолка': 'встроенная' },
      en: { 'Type': 'Automatic coffee machine', 'Pressure': '19 bar', 'Tank': '1.8L', 'Grinder': 'built-in' },
      uz: { 'Turi': 'Avtomatik kofe mashinasi', 'Bosim': '19 bar', 'Idish': '1.8L', 'Tegirmon': 'ichki' } },
    discount: 0
  },
  {
    id: 'p18', category: 'smartphones', brand: 'Nova',
    title: { ru: 'Nova Lite 4 64GB', en: 'Nova Lite 4 64GB', uz: 'Nova Lite 4 64GB' },
    basePrice: 1950000, rating: 4.1, reviews: 298,
    image: img('photo-1598327105666-5b89351aff97'),
    gallery: [img('photo-1598327105666-5b89351aff97'), img('photo-1592750475338-74b7b21085ab'), img('photo-1511707171634-5f897ff02aa9')],
    specs: { ru: { 'Экран': '6.5" IPS 90Hz', 'Память': '64GB / 4GB RAM', 'Камера': '13MP', 'Батарея': '5000 мАч' },
      en: { 'Screen': '6.5" IPS 90Hz', 'Storage': '64GB / 4GB RAM', 'Camera': '13MP', 'Battery': '5000 mAh' },
      uz: { 'Ekran': '6.5" IPS 90Hz', 'Xotira': '64GB / 4GB RAM', 'Kamera': '13MP', 'Batareya': '5000 mAh' } },
    discount: 25
  },
  {
    id: 'p19', category: 'audio', brand: 'Sonique',
    title: { ru: 'Sonique Boom Speaker', en: 'Sonique Boom Speaker', uz: 'Sonique Boom Speaker' },
    basePrice: 980000, rating: 4.5, reviews: 175,
    image: img('photo-1608043152269-423dbba4e7e1'),
    gallery: [img('photo-1608043152269-423dbba4e7e1'), img('photo-1545454675-3531b543be5d'), img('photo-1589003077984-894e133dabab')],
    specs: { ru: { 'Тип': 'Портативная колонка', 'Мощность': '40W', 'Автономность': '20ч', 'Защита': 'IP67' },
      en: { 'Type': 'Portable speaker', 'Power': '40W', 'Battery life': '20h', 'Protection': 'IP67' },
      uz: { 'Turi': 'Portativ dinamik', 'Quvvat': '40W', 'Batareya': '20 soat', 'Himoya': 'IP67' } },
    discount: 11
  },
  {
    id: 'p20', category: 'laptops', brand: 'AeroBook',
    title: { ru: 'AeroBook Go 12 Chrome', en: 'AeroBook Go 12 Chrome', uz: 'AeroBook Go 12 Chrome' },
    basePrice: 4200000, rating: 4.0, reviews: 61,
    image: img('photo-1587202372634-32705e3bf49c'),
    gallery: [img('photo-1587202372634-32705e3bf49c'), img('photo-1517336714731-489689fd1ca8'), img('photo-1541807084-5c52b6b3adef')],
    specs: { ru: { 'Экран': '12" HD', 'Память': '128GB / 4GB RAM', 'Процессор': 'Celeron N4500', 'Батарея': 'до 10ч' },
      en: { 'Screen': '12" HD', 'Storage': '128GB / 4GB RAM', 'Chipset': 'Celeron N4500', 'Battery': 'up to 10h' },
      uz: { 'Ekran': '12" HD', 'Xotira': '128GB / 4GB RAM', 'Protsessor': 'Celeron N4500', 'Batareya': '10 soatgacha' } },
    discount: 0
  }
];

export const PRODUCTS = RAW_PRODUCTS.map(p => ({
  ...p,
  offers: genOffers(p.basePrice),
  history: genHistory(p.basePrice)
}));

export function getProducts() {
  return PRODUCTS;
}

export function getProductById(id) {
  return PRODUCTS.find(p => p.id === id) || null;
}

export function getBestPrice(product) {
  return product.offers.reduce((min, o) => (o.price < min.price ? o : min), product.offers[0]);
}

export function getDeals() {
  return PRODUCTS.filter(p => p.discount >= 10).sort((a, b) => b.discount - a.discount);
}

export function searchProducts(query, lang = 'ru') {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return PRODUCTS.filter(p => {
    const title = p.title[lang]?.toLowerCase() || '';
    return title.includes(q) || p.brand.toLowerCase().includes(q) || p.category.includes(q);
  });
}