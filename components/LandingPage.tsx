import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  Sparkles,
  Image as ImageIcon,
  FileText,
  Layout,
  ArrowRight,
  ShoppingCart,
  GraduationCap,
  BrainCircuit,
  TestTubeDiagonal,
  CheckCircle2,
  BarChart3,
  Zap,
  Shield,
  Globe,
  Table,
  Search,
  AlertTriangle,
  TrendingUp,
  Package,
  Layers,
  Star,
  ChevronRight,
  Play,
} from "lucide-react";

interface LandingPageProps {
  onStart: () => void;
}

/* Animated counter hook */
function useCountUp(target: number, duration: number = 2000, startDelay: number = 300) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const timeout = setTimeout(() => {
      const startTime = Date.now();
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    }, startDelay);
    return () => clearTimeout(timeout);
  }, [target, duration, startDelay]);
  return count;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
  };

  const scoreCount = useCountUp(100, 2200, 600);
  const fieldCount = useCountUp(33, 1800, 900);
  const regionCount = useCountUp(9, 1400, 1100);

  return (
    <div className="min-h-screen bg-[#fafbfc] font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden">

      {/* ── Navigation ── */}
      <nav className="border-b border-slate-200/80 bg-white/90 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-gradient-to-br from-[#FF9900] to-[#FF6600] rounded-xl flex items-center justify-center shadow-lg shadow-orange-200/50">
              <Package className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-extrabold text-lg tracking-tight">Catalog Studio</span>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.15em]">Amazon Listing Simulator</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-xs font-medium text-slate-500 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full border border-emerald-100">Ücretsiz</span>
            <button
              onClick={onStart}
              className="text-sm font-bold bg-[#FF9900] hover:bg-[#e88a00] text-white px-5 py-2.5 rounded-full transition-all shadow-md shadow-orange-200/40 hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-2"
            >
              Hemen Başla <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <section className="relative pt-20 pb-28 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-orange-100/60 to-amber-50/40 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-indigo-100/40 to-purple-50/30 blur-3xl" />
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #e2e8f0 1px, transparent 0)', backgroundSize: '40px 40px', opacity: 0.3 }} />
        </div>

        <motion.div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Copy */}
            <div>
              <motion.div variants={itemVariants} className="flex items-center gap-2 mb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-bold shadow-sm">
                  <Zap className="w-3 h-3 text-[#FF9900]" /> A10 Algorithm Ready
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-600 text-xs font-bold shadow-sm">
                  <Sparkles className="w-3 h-3 text-purple-500" /> Gemini AI
                </span>
              </motion.div>

              <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.1] mb-6">
                Amazon Listing'ini{" "}
                <span className="relative inline-block">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF9900] to-[#FF6600]">Mükemmelleştir,</span>
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 8" fill="none"><path d="M2 6C50 2 150 2 198 6" stroke="#FF9900" strokeWidth="3" strokeLinecap="round" opacity="0.3"/></svg>
                </span>
                <br />
                Flat File'ını Hazırla
              </motion.h1>

              <motion.p variants={itemVariants} className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg">
                Gerçek zamanlı Amazon PDP önizlemesi, A10 skor analizi ve{" "}
                <strong className="text-slate-800">Seller Central uyumlu flat file</strong> dışa aktarımı — tek bir arayüzde. Listeleme hatalarını <em>yayınlamadan önce</em> yakalayın.
              </motion.p>

              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3 mb-10">
                <button
                  onClick={onStart}
                  className="group px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-bold text-base transition-all shadow-xl shadow-slate-900/10 hover:shadow-2xl hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <Play className="w-5 h-5 text-[#FF9900] group-hover:scale-110 transition-transform" />
                  Simülatörü Başlat
                </button>
                <div className="flex items-center gap-2 px-4 py-3 text-sm text-slate-500">
                  <Shield className="w-4 h-4 text-emerald-500" />
                  <span>Kayıt gerektirmez, tamamen ücretsiz</span>
                </div>
              </motion.div>

              {/* Animated Stats Row */}
              <motion.div variants={itemVariants} className="flex items-center gap-6 sm:gap-8">
                <div className="text-center">
                  <div className="text-3xl font-extrabold text-slate-900 tabular-nums">{scoreCount}</div>
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">A10 Skor Max</div>
                </div>
                <div className="w-px h-10 bg-slate-200" />
                <div className="text-center">
                  <div className="text-3xl font-extrabold text-slate-900 tabular-nums">{fieldCount}</div>
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">Flat File Alanı</div>
                </div>
                <div className="w-px h-10 bg-slate-200" />
                <div className="text-center">
                  <div className="text-3xl font-extrabold text-slate-900 tabular-nums">{regionCount}</div>
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">Marketplace</div>
                </div>
              </motion.div>
            </div>

            {/* Right: Browser Mockup */}
            <motion.div variants={itemVariants} className="relative hidden lg:block">
              <div className="rounded-2xl border border-slate-200/80 bg-white shadow-2xl shadow-slate-200/50 overflow-hidden relative">
                <div className="h-10 bg-slate-100 border-b border-slate-200 flex items-center px-4 gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-400/80" />
                  <div className="w-3 h-3 rounded-full bg-green-400/80" />
                  <div className="ml-3 bg-white border border-slate-200 rounded-lg text-[10px] text-slate-400 px-3 py-1.5 flex-1 max-w-xs flex items-center gap-1.5">
                    <ShoppingCart className="w-3 h-3 text-[#FF9900]" />
                    <span>seller-central / catalog-studio</span>
                  </div>
                </div>
                <div className="p-3 bg-slate-50 relative">
                  {/* Simulated UI */}
                  <div className="flex gap-2">
                    <div className="flex-1 bg-white rounded-xl border border-slate-200 p-4 space-y-3">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-6 h-6 rounded bg-[#131921] flex items-center justify-center">
                          <span className="text-[8px] font-bold text-white tracking-tighter">amz</span>
                        </div>
                        <div className="h-2 bg-slate-200 rounded w-32" />
                      </div>
                      <div className="flex gap-3">
                        <div className="w-20 h-20 bg-slate-100 rounded-lg border border-slate-200 flex items-center justify-center">
                          <ImageIcon className="w-8 h-8 text-slate-300" />
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className="h-2.5 bg-slate-800 rounded w-full" />
                          <div className="h-2 bg-slate-200 rounded w-4/5" />
                          <div className="flex gap-0.5 mt-1">
                            {[1,2,3,4,5].map(i => (
                              <Star key={i} className={`w-3 h-3 ${i <= 4 ? 'text-[#FF9900] fill-[#FF9900]' : 'text-slate-300'}`} />
                            ))}
                            <span className="text-[8px] text-slate-400 ml-1">104,523</span>
                          </div>
                          <div className="flex items-baseline gap-0.5 mt-1">
                            <span className="text-[8px] text-slate-500">$</span>
                            <span className="text-sm font-bold text-slate-800">24</span>
                            <span className="text-[8px] text-slate-500">99</span>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-1.5 pt-2">
                        {[1,2,3].map(i => (
                          <div key={i} className="flex items-start gap-1.5">
                            <div className="w-1 h-1 rounded-full bg-slate-400 mt-1.5 shrink-0" />
                            <div className={`h-2 bg-slate-100 rounded ${i === 1 ? 'w-full' : i === 2 ? 'w-5/6' : 'w-4/6'}`} />
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="w-28 bg-white rounded-xl border border-slate-200 p-3 space-y-2">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[8px] font-bold text-slate-500">A10</span>
                        <div className="w-8 h-8 rounded-full border-2 border-emerald-500 flex items-center justify-center">
                          <span className="text-[9px] font-extrabold text-emerald-600">92</span>
                        </div>
                      </div>
                      {['Başlık', 'Görseller', 'Bullets', 'A+', 'SEO'].map((label, i) => (
                        <div key={i}>
                          <div className="flex justify-between mb-0.5">
                            <span className="text-[7px] text-slate-400">{label}</span>
                            <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500" />
                          </div>
                          <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${85 + i * 3}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating flat file badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 bg-white border border-slate-200 rounded-xl p-3 shadow-xl shadow-slate-200/60 flex items-center gap-3 z-10"
              >
                <div className="w-10 h-10 bg-[#FF9900]/10 rounded-lg flex items-center justify-center">
                  <Table className="w-5 h-5 text-[#FF9900]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-800">Flat File Export</div>
                  <div className="text-[10px] text-slate-400">_POST_FLAT_FILE_LISTINGS_DATA_</div>
                </div>
              </motion.div>

              {/* Floating AI badge */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute -top-4 -right-4 bg-white border border-slate-200 rounded-xl p-3 shadow-xl shadow-slate-200/60 flex items-center gap-3 z-10"
              >
                <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                  <BrainCircuit className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-800">AI Görsel Editör</div>
                  <div className="text-[10px] text-slate-400">Gemini 3.1 Pro</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ── Problem → Solution Bar ── */}
      <section className="bg-slate-900 py-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIi8+PC9zdmc+')] opacity-60" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 relative z-10">
          <div className="flex items-center gap-2 text-white/60">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span className="text-sm">Feed Error 5000, Suppression, Listing Reject...</span>
          </div>
          <ChevronRight className="w-5 h-5 text-[#FF9900] hidden md:block" />
          <div className="flex items-center gap-2 text-white font-bold">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span className="text-sm">Yayınlamadan Önce Tespit Et, Mükemmel Listeleme Oluştur</span>
          </div>
        </div>
      </section>

      {/* ── Features Grid ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-[#FF9900] text-xs font-bold mb-4 border border-orange-100"
            >
              <BarChart3 className="w-3 h-3" /> Temel Yetenekler
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4"
            >
              Tek Araçta Her Şey
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg text-slate-500 max-w-2xl mx-auto"
            >
              Amazon Seller Central'a yüklemeden önce listing'inizin her detayını kontrol edin
            </motion.p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: Layout,
                color: "indigo",
                title: "Gerçek Zamanlı PDP Önizleme",
                desc: "Amazon ürün detay sayfasının birebir kopyasında değişikliklerinizi anında görün. Breadcrumbs, buy box, variations — hepsi canlı.",
              },
              {
                icon: BarChart3,
                color: "emerald",
                title: "A10 Skor Analizi",
                desc: "Başlık, görseller, bullet points, A+ içerik, açıklama, teknik özellikler ve search terms — 7 kategoride detaylı puanlama.",
              },
              {
                icon: Table,
                color: "orange",
                title: "Amazon Flat File Export",
                desc: "_POST_FLAT_FILE_LISTINGS_DATA_ formatında tab-separated dosya. item_sku, item_name, bullet_point[1-5], generic_keyword — hazır.",
              },
              {
                icon: BrainCircuit,
                color: "purple",
                title: "AI Görsel Düzenleme",
                desc: "Gemini 3.1 Pro ile ürün görsellerinizin arka planını değiştirin. 'Beyaz arka plan yap' veya 'mutfak tezgahına yerleştir' gibi komutlar.",
              },
              {
                icon: Globe,
                color: "sky",
                title: "9 Marketplace Desteği",
                desc: "US, UK, DE, FR, IT, ES, JP, AU, TR — her marketplace için doğru para birimi, ürün ID tipi (UPC/EAN) ve dil otomatik ayarlanır.",
              },
              {
                icon: Search,
                color: "amber",
                title: "Backend SEO (generic_keyword)",
                desc: "250 byte limit ile Amazon backend arama terimlerinizi optimize edin. A10 algoritmasının indeksleme kriterlerine uygun içerik oluşturun.",
              },
            ].map((feature, idx) => {
              const colorMap: Record<string, { bg: string; text: string; border: string }> = {
                indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', border: 'hover:border-indigo-200' },
                emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'hover:border-emerald-200' },
                orange: { bg: 'bg-orange-50', text: 'text-[#FF9900]', border: 'hover:border-orange-200' },
                purple: { bg: 'bg-purple-50', text: 'text-purple-600', border: 'hover:border-purple-200' },
                sky: { bg: 'bg-sky-50', text: 'text-sky-600', border: 'hover:border-sky-200' },
                amber: { bg: 'bg-amber-50', text: 'text-amber-600', border: 'hover:border-amber-200' },
              };
              const c = colorMap[feature.color];
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06 }}
                  whileHover={{ y: -4 }}
                  className={`p-6 rounded-2xl bg-white border border-slate-100 ${c.border} shadow-sm hover:shadow-lg transition-all group cursor-default`}
                >
                  <div className={`w-11 h-11 ${c.bg} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                    <feature.icon className={`w-5 h-5 ${c.text}`} />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-24 bg-slate-50 border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4"
            >
              3 Adımda Mükemmel Listeleme
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-16 left-[17%] right-[17%] h-[2px] bg-gradient-to-r from-[#FF9900]/20 via-[#FF9900] to-[#FF9900]/20" />

            {[
              {
                step: "01",
                icon: FileText,
                title: "İçeriğini Oluştur",
                desc: "Başlık, bullet points, açıklama, teknik özellikler ve A+ içeriğini kontrol panelinden düzenle. Her değişiklik anında Amazon PDP'de görünsün.",
              },
              {
                step: "02",
                icon: BarChart3,
                title: "Skorunu Optimize Et",
                desc: "A10 algoritma puanını takip et. Hata ve uyarıları düzelterek 90+ skora ulaş. Başlık uzunluğu, görsel sayısı, search terms — her detay kontrol altında.",
              },
              {
                step: "03",
                icon: Table,
                title: "Flat File'ını İndir",
                desc: "Amazon Seller Central formatında (_POST_FLAT_FILE_LISTINGS_DATA_) tab-separated dosyanı indir. Direkt yükle, sıfır feed error.",
              },
            ].map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="relative text-center"
              >
                <div className="w-14 h-14 bg-white border-2 border-[#FF9900] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-orange-100/50 relative z-10">
                  <step.icon className="w-6 h-6 text-[#FF9900]" />
                </div>
                <span className="text-[11px] font-extrabold text-[#FF9900] uppercase tracking-[0.2em] mb-2 block">Adım {step.step}</span>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Flat File Detail Section ── */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 -mr-32 -mt-32 w-[500px] h-[500px] rounded-full bg-[#FF9900]/10 blur-[100px]" />
        <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-[400px] h-[400px] rounded-full bg-indigo-600/10 blur-[100px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF9900]/20 text-[#FF9900] text-xs font-bold mb-6 border border-[#FF9900]/30">
                <Table className="w-3 h-3" /> Amazon Uyumlu Format
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight">
                Seller Central'a Hazır<br />
                <span className="text-[#FF9900]">Flat File Çıktısı</span>
              </h2>
              <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                Oluşturduğunuz listing otomatik olarak Amazon'un beklediği formata dönüştürülür. Tab-separated dosyayı indirin, Seller Central'a yükleyin — hepsi bu kadar.
              </p>
              <ul className="space-y-4">
                {[
                  { label: "33 Attribute", desc: "item_sku, item_name, bullet_point[1-5], generic_keyword, main_image_url ve daha fazlası" },
                  { label: "Marketplace Uyumu", desc: "Seçtiğiniz marketplace'e göre para birimi (USD/EUR/GBP) ve ID tipi (UPC/EAN) otomatik ayarlanır" },
                  { label: "Feed Type", desc: "_POST_FLAT_FILE_LISTINGS_DATA_ — Amazon'un all-in-one flat file formatı" },
                  { label: "Panoya Kopyala", desc: "Tek tıkla flat file verisini panoya kopyalayıp direkt spreadsheet'e yapıştırın" },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="mt-1 w-5 h-5 rounded-full bg-[#FF9900]/20 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-3 h-3 text-[#FF9900]" />
                    </div>
                    <div>
                      <span className="text-white font-bold text-sm">{item.label}</span>
                      <span className="text-slate-400 text-sm ml-1">— {item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Terminal mockup */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center gap-2 px-4 py-3 bg-slate-800 border-b border-slate-700">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-amber-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
                <span className="text-xs text-slate-500 ml-2 font-mono">flat-file-export.txt</span>
              </div>
              <div className="p-5 font-mono text-xs leading-relaxed overflow-x-auto">
                <div className="text-slate-500 mb-1"># TemplateType=Listing  Version=2024.1</div>
                <div className="text-[#FF9900] mb-1">item_sku{'\t'}item_name{'\t'}brand_name{'\t'}...</div>
                <div className="text-slate-400 mb-3">SKU{'\t'}Product Name{'\t'}Brand{'\t'}...</div>
                <div className="text-emerald-400">FLSTR-A2K9{'\t'}<span className="text-white">FULLSTAR Vegetable Chopper...</span>{'\t'}<span className="text-purple-400">Fullstar</span>{'\t'}...</div>
                <div className="mt-4 pt-4 border-t border-slate-700 text-slate-500">
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400">21/33 alanlar dolduruldu</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-3 h-3 text-sky-400" />
                    <span className="text-sky-400">Marketplace: US | Currency: USD | ID: UPC</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Trust / Social proof ── */}
      <section className="py-16 bg-white border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "9", label: "Amazon Marketplace", icon: Globe },
              { value: "33+", label: "Flat File Attribute", icon: Table },
              { value: "7", label: "A10 Skor Kategorisi", icon: BarChart3 },
              { value: "100%", label: "Ücretsiz Kullanım", icon: Shield },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center"
              >
                <stat.icon className="w-5 h-5 text-[#FF9900] mb-2" />
                <div className="text-2xl md:text-3xl font-extrabold text-slate-900">{stat.value}</div>
                <div className="text-xs font-medium text-slate-500 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Section ── */}
      <section className="py-24 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white border border-slate-200 rounded-3xl p-10 md:p-14 shadow-xl shadow-slate-100/50 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#FF9900] via-[#FF6600] to-[#FF9900]" />

            <div className="w-16 h-16 bg-gradient-to-br from-[#FF9900] to-[#FF6600] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-orange-200/50">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              Listing Kalitenizi<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF9900] to-[#FF6600]">Bir Üst Seviyeye Taşıyın</span>
            </h2>
            <p className="text-lg text-slate-500 mb-8 max-w-lg mx-auto">
              Feed error almadan önce listing'inizi optimize edin. Simülatörü başlatın, A10 skorunuzu yükseltin, flat file'ınızı indirin.
            </p>

            <button
              onClick={onStart}
              className="group px-10 py-5 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-bold text-lg transition-all shadow-xl shadow-slate-900/10 hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-3 mx-auto"
            >
              <Play className="w-6 h-6 text-[#FF9900] group-hover:scale-110 transition-transform" />
              Ücretsiz Simülatörü Başlat
            </button>

            <div className="flex items-center justify-center gap-4 mt-6 text-sm text-slate-400">
              <div className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-emerald-500" />
                <span>Kayıt yok</span>
              </div>
              <span className="text-slate-300">|</span>
              <div className="flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>Anında başla</span>
              </div>
              <span className="text-slate-300">|</span>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500" />
                <span>%100 ücretsiz</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-10 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 bg-gradient-to-br from-[#FF9900] to-[#FF6600] rounded-lg flex items-center justify-center">
                <Package className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-sm text-slate-700">Catalog Studio</span>
            </div>
            <p className="text-xs text-slate-400 text-center max-w-xl">
              <strong>Yasal Uyarı:</strong> Bu uygulama Amazon.com veya iştirakleri ile ilişkili, sponsorlu veya onaylı değildir. Bağımsız olarak geliştirilen bir listeleme simülatörüdür.
            </p>
            <p className="text-xs text-slate-400">&copy; {new Date().getFullYear()} Catalog Studio</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
