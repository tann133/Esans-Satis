// Site geneli örnek veri. Duyuru ileride admin panelinden gelecek.

// Sitenin mottosu — her yerde bu yazımla kullanılır
export const motto = "Scents of the world";

// Duyuru barında gösterilen tek mesaj (admin panelinden yönetilecek)
export const announcement = {
  id: "kis-2026",
  text: "Açılışa özel tüm esanslarda %15 indirim.",
};

// children: alt menü listesinin adı (submenus içinde)
export const mainNav = [
  { label: "Esanslar", href: "/esanslar", group: "Kategoriler", children: "categories" },
  { label: "Notalar", href: "/notalar", group: "Notalar", children: "notes" },
  { label: "İndirimdekiler", href: "/indirimdekiler" },
  { label: "Rehber", href: "/rehber", group: "Rehber", children: "guide" },
  { label: "Outlet", href: "/outlet" },
];

export const categoryNav = [
  { label: "Parfüm esansı", href: "/esanslar/parfum" },
  { label: "Kolonya esansı", href: "/esanslar/kolonya" },
  { label: "Oda kokusu esansı", href: "/esanslar/oda-kokusu" },
];

export const guideNav = [
  { label: "Parfüm hesaplama", href: "/karisim-hesaplayici" },
  { label: "Yazılar", href: "/rehber" },
];

export const notesNav = [
  { label: "Nota sözlüğü", href: "/notalar" },
  { label: "Bütün notalar", href: "/notalar#butun-notalar" },
  { label: "Koku aileleri", href: "/notalar#koku-aileleri" },
];

export const accountNav = [
  { label: "Favoriler", href: "/favoriler" },
  { label: "Hesabım", href: "/hesabim" },
  { label: "Sipariş takibi", href: "/siparis-takibi" },
  { label: "İletişim", href: "/iletisim" },
];

export const freeShippingLimit = 1500;

// İletişim bilgileri — gerçek değerlerle değiştirilecek
export const contact = {
  whatsapp: "905000000000",
  phone: "0 (500) 000 00 00",
  email: "destek@esanssatis.com",
};

// Şirket bilgileri — yasal metinlerde kullanılır. Köşeli parantezli alanlar gerçek bilgilerle doldurulmalıdır.
export const company = {
  name: "[Şirket unvanı]",
  brand: "Esans Satış",
  mersis: "[MERSİS numarası]",
  address: "[Şirket adresi]",
  kep: "[KEP adresi]",
};

export const submenus = { categories: categoryNav, guide: guideNav, notes: notesNav };
