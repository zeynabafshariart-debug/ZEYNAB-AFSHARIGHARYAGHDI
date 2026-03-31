import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Factory, 
  ShieldCheck, 
  Snowflake, 
  ArrowRight, 
  X, 
  Menu,
  ChevronRight, 
  Package, 
  Download, 
  Mail, 
  Phone, 
  MapPin,
  CheckCircle2
} from 'lucide-react';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('Genel Tedarik');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const openModal = (product: string) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const downloadSpecs = (product: string) => {
    showToast(`${product} spesifikasyon belgesi hazırlanıyor...`);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-zinc-50">
        {/* Toast Notification */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-zinc-900 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-3"
            >
              <CheckCircle2 className="w-5 h-5 text-green-400" />
              <span className="text-sm font-medium">{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navbar */}
        <nav className="fixed top-0 w-full z-40 glass-nav border-b border-zinc-200">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <Factory className="w-6 h-6 text-zinc-900" />
              <span className="text-xl font-bold tracking-tight text-zinc-900">ÇAYIROVA GURME</span>
            </Link>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600">
              <Link to="/" className="hover:text-zinc-900 transition-colors">Ana Sayfa</Link>
              <Link to="/urunler" className="hover:text-zinc-900 transition-colors">Ürün Grupları</Link>
              <a href="#footer" className="hover:text-zinc-900 transition-colors">İletişim</a>
            </div>
            
            <div className="hidden md:block">
              <button 
                onClick={() => openModal('Genel Tedarik')}
                className="bg-zinc-900 text-white px-5 py-2.5 rounded-md text-sm font-medium hover:bg-zinc-800 transition-colors"
              >
                Kurumsal Teklif Al
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden p-2 text-zinc-900"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu Dropdown */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden bg-white border-b border-zinc-200 overflow-hidden"
              >
                <div className="px-6 py-4 flex flex-col gap-4 text-sm font-medium text-zinc-600">
                  <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-zinc-900 transition-colors py-2">Ana Sayfa</Link>
                  <Link to="/urunler" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-zinc-900 transition-colors py-2">Ürün Grupları</Link>
                  <a href="#footer" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-zinc-900 transition-colors py-2">İletişim</a>
                  <button 
                    onClick={() => { setIsMobileMenuOpen(false); openModal('Genel Tedarik'); }}
                    className="bg-zinc-900 text-white px-5 py-3.5 rounded-md text-sm font-medium hover:bg-zinc-800 transition-colors w-full text-center mt-2"
                  >
                    Kurumsal Teklif Al
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        {/* Main Content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/urunler" element={<Products openModal={openModal} downloadSpecs={downloadSpecs} />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer id="footer" className="bg-zinc-950 text-zinc-400 py-16 border-t border-zinc-900">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Factory className="w-6 h-6 text-white" />
                <span className="text-2xl font-bold tracking-tight text-white">ÇAYIROVA GURME</span>
              </div>
              <p className="max-w-sm leading-relaxed">
                HORECA ve zincir marketler için endüstriyel ölçekte, güvenilir, izlenebilir ve standartize gurme şarküteri tedarik çözümleri.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-6">Kurumsal İletişim</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-center gap-3"><Mail className="w-4 h-4 text-zinc-500"/> b2b@cayirovagurme.com</li>
                <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-zinc-500"/> +90 (850) 123 45 67</li>
                <li className="flex items-start gap-3"><MapPin className="w-4 h-4 text-zinc-500 mt-0.5"/> Organize Sanayi Bölgesi,<br/>1. Cadde No: 42, İstanbul</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-6">Sertifikasyonlar</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-zinc-500" /> ISO 9001:2015</li>
                <li className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-zinc-500" /> ISO 22000:2018</li>
                <li className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-zinc-500" /> HACCP</li>
                <li className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-zinc-500" /> Helal Kesim Sertifikası</li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-zinc-900 text-sm text-zinc-600 flex flex-col md:flex-row justify-between items-center">
            <p>© 2026 Çayırova Gurme Endüstriyel Gıda A.Ş. Tüm hakları saklıdır.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-zinc-300 transition-colors">Gizlilik Politikası</a>
              <a href="#" className="hover:text-zinc-300 transition-colors">KVKK Aydınlatma Metni</a>
            </div>
          </div>
        </footer>

        {/* Quote Modal */}
        <AnimatePresence>
          {isModalOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeModal}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-white rounded-2xl shadow-2xl z-50 overflow-hidden"
              >
                <div className="p-6 border-b border-zinc-100 flex justify-between items-center bg-zinc-50">
                  <div>
                    <h3 className="text-xl font-bold text-zinc-900">Kurumsal Tedarik Formu</h3>
                    <p className="text-sm text-zinc-500 mt-1">Satış ekibimiz en kısa sürede sizinle iletişime geçecektir.</p>
                  </div>
                  <button onClick={closeModal} className="p-2 hover:bg-zinc-200 rounded-full transition-colors">
                    <X className="w-5 h-5 text-zinc-500" />
                  </button>
                </div>
                
                <form className="p-6 space-y-5" onSubmit={(e) => { e.preventDefault(); closeModal(); showToast('Talebiniz başarıyla alındı.'); }}>
                  <div className="grid grid-cols-2 gap-5">
                    <div className="col-span-2">
                      <label className="block text-sm font-medium text-zinc-700 mb-1.5">Firma Unvanı *</label>
                      <input required type="text" className="w-full px-4 py-2.5 rounded-md border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent" placeholder="Örn: ABC Otelcilik A.Ş." />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-sm font-medium text-zinc-700 mb-1.5">Yetkili Adı Soyadı *</label>
                      <input required type="text" className="w-full px-4 py-2.5 rounded-md border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent" />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-sm font-medium text-zinc-700 mb-1.5">Telefon *</label>
                      <input required type="tel" className="w-full px-4 py-2.5 rounded-md border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent" placeholder="+90 5XX XXX XX XX" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm font-medium text-zinc-700 mb-1.5">Kurumsal E-posta *</label>
                      <input required type="email" className="w-full px-4 py-2.5 rounded-md border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent" placeholder="isim@firma.com" />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-sm font-medium text-zinc-700 mb-1.5">İlgilenilen Ürün</label>
                      <select value={selectedProduct} onChange={(e) => setSelectedProduct(e.target.value)} className="w-full px-4 py-2.5 rounded-md border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent bg-white">
                        <option value="Genel Tedarik">Genel Tedarik</option>
                        <option value="Gurme Kırmızı Et">Gurme Kırmızı Et</option>
                        <option value="İleri İşlenmiş Şarküteri">İleri İşlenmiş Şarküteri</option>
                        <option value="Gurme Peynir & Meze">Gurme Peynir & Meze</option>
                      </select>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-sm font-medium text-zinc-700 mb-1.5">Tahmini Aylık Hacim</label>
                      <select className="w-full px-4 py-2.5 rounded-md border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent bg-white">
                        <option value="500kg - 1 Ton">500kg - 1 Ton</option>
                        <option value="1 Ton - 5 Ton">1 Ton - 5 Ton</option>
                        <option value="5 Ton - 20 Ton">5 Ton - 20 Ton</option>
                        <option value="20 Ton+">20 Ton+</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="pt-4">
                    <button type="submit" className="w-full bg-zinc-900 text-white py-3.5 rounded-md font-medium hover:bg-zinc-800 transition-colors">
                      Teklif Talebini Gönder
                    </button>
                  </div>
                </form>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </BrowserRouter>
  );
}

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 leading-[1.1] mb-6">
              Endüstriyel Ölçekte,<br/>Gurme Standartlar.
            </h1>
            <p className="text-base md:text-lg text-zinc-600 mb-10 max-w-lg leading-relaxed">
              HORECA ve zincir marketler için tasarlanmış, yüksek tonajlı ve kesintisiz soğuk zincir garantili profesyonel şarküteri ve gurme gıda tedarik altyapısı.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4">
              <a 
                href="tel:+908501234567" 
                className="w-full sm:w-auto justify-center bg-zinc-900 text-white px-8 py-4 rounded-md font-medium hover:bg-zinc-800 transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4" /> Bizi Arayın
              </a>
              <Link 
                to="/urunler" 
                className="w-full sm:w-auto justify-center bg-white text-zinc-900 border border-zinc-200 px-8 py-4 rounded-md font-medium hover:bg-zinc-50 transition-colors flex items-center gap-2"
              >
                Ürünleri İncele <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1606850246029-dd00bd5eff97?q=80&w=2070&auto=format&fit=crop" 
              alt="Gurme Şarküteri Ürünleri" 
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
          </motion.div>
        </div>
      </section>

      {/* Capacity & Quality Metrics */}
      <section id="capacity" className="bg-zinc-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Factory className="w-10 h-10 text-zinc-400 mb-6" />
              <h3 className="text-2xl font-semibold mb-3">Günlük 50 Ton Üretim</h3>
              <p className="text-zinc-400 leading-relaxed">Büyük ölçekli taleplerinize kesintisiz ve standart kalitede yanıt verecek endüstriyel işleme altyapısı.</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <ShieldCheck className="w-10 h-10 text-zinc-400 mb-6" />
              <h3 className="text-2xl font-semibold mb-3">ISO & HACCP Sertifikalı</h3>
              <p className="text-zinc-400 leading-relaxed">Uluslararası standartlarda, uçtan uca izlenebilir ve bağımsız denetimlerden geçmiş hijyenik üretim süreçleri.</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Snowflake className="w-10 h-10 text-zinc-400 mb-6" />
              <h3 className="text-2xl font-semibold mb-3">-18°C / +4°C Soğuk Zincir</h3>
              <p className="text-zinc-400 leading-relaxed">Ürün bütünlüğünü fabrikadan deponuza kadar koruyan, GPS ve ısı takip sistemli özmal frigofirik lojistik filosu.</p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

function Products({ openModal, downloadSpecs }: { openModal: (p: string) => void, downloadSpecs: (p: string) => void }) {
  return (
    <section className="pt-32 pb-24 bg-zinc-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 max-w-2xl">
          <h2 className="text-4xl font-bold tracking-tight text-zinc-900 mb-4">Gurme Tedarik Çözümleri</h2>
          <p className="text-lg text-zinc-600">İşletmenizin operasyonel ihtiyaçlarına özel, standartize edilmiş ve teknik spesifikasyonları belirlenmiş gurme ürün grupları.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Product 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-zinc-200 rounded-xl overflow-hidden group flex flex-col"
          >
            <div className="h-64 overflow-hidden bg-zinc-100 relative">
              <img 
                src="https://images.unsplash.com/photo-1603048297172-c92544798d5e?q=80&w=800&auto=format&fit=crop" 
                alt="Gurme Kırmızı Et" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <h3 className="text-xl font-semibold text-zinc-900 mb-4">Gurme Kırmızı Et</h3>
              <ul className="space-y-3 mb-8 flex-grow">
                <li className="flex items-center gap-3 text-sm text-zinc-600">
                  <Package className="w-4 h-4 text-zinc-400" /> Min. Sipariş: 500 kg
                </li>
                <li className="flex items-center gap-3 text-sm text-zinc-600">
                  <ShieldCheck className="w-4 h-4 text-zinc-400" /> Ambalaj: Vakum / Dökme
                </li>
                <li className="flex items-center gap-3 text-sm text-zinc-600">
                  <Snowflake className="w-4 h-4 text-zinc-400" /> Raf Ömrü: 14 Gün (+4°C)
                </li>
              </ul>
              <div className="flex flex-col gap-3 mt-auto">
                <button 
                  onClick={() => openModal('Gurme Kırmızı Et')} 
                  className="w-full bg-zinc-900 text-white py-3 rounded-md font-medium hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2"
                >
                  Teklif Al <ChevronRight className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => downloadSpecs('Gurme Kırmızı Et')} 
                  className="w-full bg-white text-zinc-700 border border-zinc-200 py-3 rounded-md font-medium hover:bg-zinc-50 transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" /> Spesifikasyon İndir
                </button>
              </div>
            </div>
          </motion.div>

          {/* Product 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white border border-zinc-200 rounded-xl overflow-hidden group flex flex-col"
          >
            <div className="h-64 overflow-hidden bg-zinc-100 relative">
              <img 
                src="https://images.unsplash.com/photo-1628268909376-e8c44bb3153f?q=80&w=800&auto=format&fit=crop" 
                alt="İleri İşlenmiş Şarküteri" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <h3 className="text-xl font-semibold text-zinc-900 mb-4">İleri İşlenmiş Şarküteri</h3>
              <ul className="space-y-3 mb-8 flex-grow">
                <li className="flex items-center gap-3 text-sm text-zinc-600">
                  <Package className="w-4 h-4 text-zinc-400" /> Min. Sipariş: 300 kg
                </li>
                <li className="flex items-center gap-3 text-sm text-zinc-600">
                  <ShieldCheck className="w-4 h-4 text-zinc-400" /> Ambalaj: Modifiye Atmosfer (MAP)
                </li>
                <li className="flex items-center gap-3 text-sm text-zinc-600">
                  <Snowflake className="w-4 h-4 text-zinc-400" /> Raf Ömrü: 45 Gün (+4°C)
                </li>
              </ul>
              <div className="flex flex-col gap-3 mt-auto">
                <button 
                  onClick={() => openModal('İleri İşlenmiş Şarküteri')} 
                  className="w-full bg-zinc-900 text-white py-3 rounded-md font-medium hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2"
                >
                  Teklif Al <ChevronRight className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => downloadSpecs('İleri İşlenmiş Şarküteri')} 
                  className="w-full bg-white text-zinc-700 border border-zinc-200 py-3 rounded-md font-medium hover:bg-zinc-50 transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" /> Spesifikasyon İndir
                </button>
              </div>
            </div>
          </motion.div>

          {/* Product 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white border border-zinc-200 rounded-xl overflow-hidden group flex flex-col"
          >
            <div className="h-64 overflow-hidden bg-zinc-100 relative">
              <img 
                src="https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?q=80&w=800&auto=format&fit=crop" 
                alt="Gurme Peynir & Meze" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-8 flex flex-col flex-grow">
              <h3 className="text-xl font-semibold text-zinc-900 mb-4">Gurme Peynir & Meze</h3>
              <ul className="space-y-3 mb-8 flex-grow">
                <li className="flex items-center gap-3 text-sm text-zinc-600">
                  <Package className="w-4 h-4 text-zinc-400" /> Min. Sipariş: 100 kg
                </li>
                <li className="flex items-center gap-3 text-sm text-zinc-600">
                  <ShieldCheck className="w-4 h-4 text-zinc-400" /> Ambalaj: Vakum / Özel Kap
                </li>
                <li className="flex items-center gap-3 text-sm text-zinc-600">
                  <Snowflake className="w-4 h-4 text-zinc-400" /> Raf Ömrü: 30 Gün (+4°C)
                </li>
              </ul>
              <div className="flex flex-col gap-3 mt-auto">
                <button 
                  onClick={() => openModal('Gurme Peynir & Meze')} 
                  className="w-full bg-zinc-900 text-white py-3 rounded-md font-medium hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2"
                >
                  Teklif Al <ChevronRight className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => downloadSpecs('Gurme Peynir & Meze')} 
                  className="w-full bg-white text-zinc-700 border border-zinc-200 py-3 rounded-md font-medium hover:bg-zinc-50 transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" /> Spesifikasyon İndir
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
