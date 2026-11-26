import React, { useState, useEffect, useRef } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, useNavigate, useParams, Link } from "react-router-dom";
import axios from "axios";
import { 
  Globe, Download, Share2, Copy, Check, FileText, Mail, 
  Smartphone, Monitor, Sparkles, ShieldCheck, Heart, 
  ArrowRight, Layers, Info, CheckCircle2, QrCode, ExternalLink,
  ChevronRight, RefreshCw, Star, Zap, Eye, Terminal
} from "lucide-react";
import { toast, Toaster } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;
const EMAIL_ZIP_URL = "https://customer-assets-jt897jd0.emergentagent.net/job_0bde33c0-bea4-4e0d-b5b4-a568d9d353e8/artifacts/98d216b2e95d1236_qamar_al_sharq_kefir_250ml_email_link.zip";

const translations = {
  ar: {
    brandName: "قمر الشرق",
    productTitle: "قمر الشرق كفير 250 مل",
    tagline: "مشروب كفير طازج وصحي، غني بالبروبيوتيك الطبيعي لدعم صحة الجهاز الهضمي والمناعة.",
    category: "ألبان طبيعية / كفير",
    size: "250 مل",
    organic: "عضوي 100%",
    probiotics: "أكثر من 10 مليارات بروبيوتيك حيي",
    sharePage: "مشاركة الصفحة العامة",
    downloadZip: "تحميل تصميم البريد (ZIP)",
    previewEmail: "معاينة تصميم البريد الإلكتروني",
    viewModeMobile: "عرض جوال",
    viewModeDesktop: "عرض سطح المكتب",
    copied: "تم النسخ بنجاح إلى الحافظة!",
    copyLink: "نسخ الرابط العام",
    featuresTitle: "مميزات المنتج",
    feature1: "مخمر ببطء لأكثر من 24 ساعة لضمان أقصى فائدة بكتيرية.",
    feature2: "خالٍ تماماً من المواد الحافظة والمنكهات الاصطناعية.",
    feature3: "غني بالكالسيوم والبروتين والفيتامينات B و K2.",
    ingredients: "المكونات: حليب أبقار طازج طبيعي، حبوب الكفير الحية (Kefir Grains).",
    nutrition: "القيم الغذائية (لكل 250 مل): السعرات: 130 | البروتين: 8ج | الدهون: 5ج | الكالسيوم: 30%",
    emailDesignTitle: "حملة البريد الإلكتروني التسويقية (مرفقة بتصميم HTML جاهز)",
    emailSubject: "موضوع البريد: 🥛 جرب كفير قمر الشرق الجديد 250 مل - طاقة وصحة في كل رشفة!",
    downloadReady: "ملف الـ ZIP جاهز للتحميل ويحتوي على قوالب HTML وصور الحملة التسويقية.",
    downloadUnavailable: "عذراً، ملف التحميل غير متوفر مؤقتاً في هذا الإصدار التجريبي.",
    footerText: "جميع الحقوق محفوظة © 2026 قمر الشرق للأغذية العضوية.",
    switchLang: "English",
    switchToIndonesian: "Indonesian",
    marketingTeamNote: "مخصص للعملاء وفرق التسويق والموزعين لمشاركة الصفحة وتحميل مواد الحملة بكل سهولة."
  },
  en: {
    brandName: "Qamar Al Sharq",
    productTitle: "Qamar Al Sharq Kefir 250ml",
    tagline: "Fresh, healthy probiotic kefir drink, rich in natural cultures to support gut health and immunity.",
    category: "Natural Dairy / Kefir",
    size: "250 ml",
    organic: "100% Organic",
    probiotics: "10+ Billion Live Probiotics",
    sharePage: "Share Public Page",
    downloadZip: "Download Email Design (ZIP)",
    previewEmail: "Preview Email Campaign",
    viewModeMobile: "Mobile View",
    viewModeDesktop: "Desktop View",
    copied: "Link copied successfully to clipboard!",
    copyLink: "Copy Public Link",
    featuresTitle: "Product Highlights",
    feature1: "Slow-fermented for over 24 hours for maximum probiotic potency.",
    feature2: "100% free from artificial preservatives and flavors.",
    feature3: "Rich in calcium, protein, and vitamins B & K2.",
    ingredients: "Ingredients: Fresh natural cow's milk, live kefir grains.",
    nutrition: "Nutrition Facts (per 250ml): Calories: 130 | Protein: 8g | Fat: 5g | Calcium: 30%",
    emailDesignTitle: "Email Marketing Campaign (HTML Template Package)",
    emailSubject: "Subject: 🥛 Discover New Qamar Al Sharq Kefir 250ml - Vitality in Every Sip!",
    downloadReady: "ZIP archive is ready for download, containing responsive HTML emails and marketing graphics.",
    downloadUnavailable: "Sorry, download is temporarily unavailable in this preview demo.",
    footerText: "All rights reserved © 2026 Qamar Al Sharq Organic Foods.",
    switchLang: "العربية",
    switchToIndonesian: "Indonesian",
    marketingTeamNote: "Designed for customers, marketing teams, and distributors to easily share the product page and download campaign assets."
  },
  id: {
    brandName: "Qamar Al Sharq",
    productTitle: "Qamar Al Sharq Kefir 250ml",
    tagline: "Minuman kefir probiotik segar dan sehat, kaya akan kultur alami untuk mendukung kesehatan pencernaan dan kekebalan tubuh.",
    category: "Susu Alami / Kefir",
    size: "250 ml",
    organic: "100% Organik",
    probiotics: "10+ Miliar Probiotik Hidup",
    sharePage: "Bagikan Halaman Publik",
    downloadZip: "Unduh Desain Email (ZIP)",
    previewEmail: "Pratinjau Kampanye Email",
    viewModeMobile: "Tampilan Seluler",
    viewModeDesktop: "Tampilan Desktop",
    copied: "Tautan berhasil disalin ke papan klip!",
    copyLink: "Salin Tautan Publik",
    featuresTitle: "Keunggulan Produk",
    feature1: "Difementasi lambat selama lebih dari 24 jam untuk potensi probiotik maksimal.",
    feature2: "100% bebas dari bahan pengawet dan perisa buatan.",
    feature3: "Kaya akan kalsium, protein, serta vitamin B & K2.",
    ingredients: "Bahan: Susu sapi segar alami, biji kefir hidup.",
    nutrition: "Informasi Nilai Gizi (per 250ml): Kalori: 130 | Protein: 8g | Lemak: 5g | Kalsium: 30%",
    emailDesignTitle: "Kampanye Pemasaran Email (Paket Template HTML)",
    emailSubject: "Subjek: 🥛 Rasakan Kefir Qamar Al Sharq 250ml Baru - Vitalitas di Setiap Tegukan!",
    downloadReady: "Arsip ZIP siap diunduh, berisi email HTML responsif dan aset grafis pemasaran.",
    downloadUnavailable: "Maaf, unduhan untuk sementara tidak tersedia di demo pratinjau ini.",
    footerText: "Hak cipta dilindungi undang-undang © 2026 Qamar Al Sharq Organic Foods.",
    switchLang: "العربية",
    switchToIndonesian: "English",
    marketingTeamNote: "Dirancang untuk pelanggan, tim pemasaran, dan distributor untuk membagikan halaman produk dan mengunduh materi kampanye dengan mudah."
  }
};

const ProductPage = () => {
  const [lang, setLang] = useState("ar");
  const [viewMode, setViewMode] = useState("desktop");
  const [downloading, setDownloading] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const t = translations[lang];

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success(t.copied);
    } catch (error) {
      toast.error(t.copyLink);
    }
  };

  const handleDownloadZip = () => {
    setDownloading(true);
    const element = document.createElement("a");
    element.href = EMAIL_ZIP_URL;
    element.download = "qamar-al-sharq-kefir-250ml-email-design.zip";
    element.target = "_blank";
    element.rel = "noopener noreferrer";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    window.setTimeout(() => setDownloading(false), 700);
    toast.success(t.downloadReady);
  };

  const toggleLanguage = () => {
    if (lang === "ar") setLang("en");
    else if (lang === "en") setLang("id");
    else setLang("ar");
  };

  return (
    <div className={`min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950 ${lang === 'ar' ? 'rtl' : 'ltr'}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <Toaster position="top-center" richColors />
      
      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/80 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-20 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center shadow-lg shadow-emerald-900/30">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-emerald-400 to-teal-200 bg-clip-text text-transparent" data-testid="brand-title">
                {t.brandName}
              </span>
              <span className="block text-xs text-slate-400 font-medium">{t.category}</span>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto">
            <div className="flex items-center gap-1 rounded-xl bg-slate-800 border border-slate-700 p-1" data-testid="language-switcher">
              <Globe className="w-4 h-4 text-emerald-400 mx-1.5" />
              {[['ar', 'العربية'], ['en', 'English'], ['id', 'Bahasa']].map(([code, label]) => (
                <button
                  key={code}
                  onClick={() => setLang(code)}
                  data-testid={`language-${code}-btn`}
                  aria-pressed={lang === code}
                  className={`min-h-9 px-2.5 rounded-lg text-xs font-semibold transition ${lang === code ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-slate-100'}`}
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              onClick={handleCopyLink}
              data-testid="share-link-top-btn"
              className="px-4 py-2 rounded-lg text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white transition flex items-center gap-2 shadow-md shadow-emerald-900/20"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.sharePage}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero / Main Product Showcase */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        
        {/* Marketing Banner Notice */}
        <div className="mb-8 p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/50 flex items-start gap-3 text-sm text-emerald-200">
          <Info className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold block mb-1">Public Shareable Product Page (بدون تسجيل دخول)</span>
            <p className="text-emerald-300/80 text-xs sm:text-sm">{t.marketingTeamNote}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Product Details & Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
              <Star className="w-3.5 h-3.5 fill-emerald-400" />
              <span>{t.organic}</span>
              <span className="mx-1">•</span>
              <span>{t.size}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white" data-testid="product-heading">
              {t.productTitle}
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              {t.tagline}
            </p>

            {/* Badges / highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">Culture Power</div>
                  <div className="text-sm font-semibold text-slate-200">{t.probiotics}</div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-400">Quality Assured</div>
                  <div className="text-sm font-semibold text-slate-200">100% Halal & Clean</div>
                </div>
              </div>
            </div>

            {/* Feature bullets */}
            <div className="space-y-2.5 pt-2 border-t border-slate-800/80">
              <div className="flex items-start gap-2.5 text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                <span>{t.feature1}</span>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                <span>{t.feature2}</span>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                <span>{t.feature3}</span>
              </div>
            </div>

            {/* Ingredients & Nutrition Accordion / Info Box */}
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800/80 space-y-2 text-xs sm:text-sm text-slate-300">
              <div className="font-semibold text-emerald-400">{t.ingredients}</div>
              <div className="text-slate-400">{t.nutrition}</div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Button
                onClick={handleDownloadZip}
                disabled={downloading}
                data-testid="download-zip-btn"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-6 rounded-xl flex items-center gap-3 shadow-lg shadow-emerald-900/40 transition flex-1 sm:flex-none justify-center"
              >
                {downloading ? (
                  <RefreshCw className="w-5 h-5 animate-spin" />
                ) : (
                  <Download className="w-5 h-5" />
                )}
                <span>{t.downloadZip}</span>
              </Button>

              <Button
                onClick={() => setPreviewOpen(true)}
                data-testid="preview-email-modal-btn"
                variant="outline"
                className="border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold px-6 py-6 rounded-xl flex items-center gap-3 transition flex-1 sm:flex-none justify-center"
              >
                <Eye className="w-5 h-5 text-emerald-400" />
                <span>{t.previewEmail}</span>
              </Button>
            </div>
          </div>

          {/* Product Visual / Bottle Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative group rounded-3xl p-1 bg-gradient-to-b from-emerald-500/30 via-slate-800 to-slate-900 shadow-2xl">
              <div className="relative rounded-[22px] bg-slate-900 p-6 sm:p-8 overflow-hidden flex flex-col items-center text-center">
                
                {/* Background ambient glow */}
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-teal-600/10 rounded-full blur-3xl pointer-events-none" />

                <div className="w-full flex justify-between items-center mb-6">
                  <Badge variant="outline" className="border-emerald-500/40 text-emerald-400 bg-emerald-950/40 px-3 py-1">
                    250 ml Edition
                  </Badge>
                  <span className="text-xs text-slate-400 font-mono">SKU: QAS-KEFIR-250</span>
                </div>

                {/* Product Image */}
                <div className="relative my-4 w-48 h-64 sm:w-56 sm:h-72 rounded-2xl overflow-hidden shadow-2xl border border-slate-700/60 bg-slate-950">
                  <img
                    src="https://images.unsplash.com/photo-1639151082235-406d8eb262b9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA4Mzl8MHwxfHNlYXJjaHwyfHxhcnRpc2FuYWwlMjBkYWlyeSUyMGJvdHRsZSUyMGhlYWx0aHklMjBtaWxrfGVufDB8fHx8MTc5NTY2MjkzNXww&ixlib=rb-4.1.0&q=85"
                    alt="Qamar Al Sharq Kefir 250ml"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    data-testid="product-image"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-0 right-0 text-center">
                    <span className="text-xs font-bold text-emerald-300 tracking-wider uppercase">قمر الشرق • Kefir</span>
                  </div>
                </div>

                <div className="w-full mt-4 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span>Public Share Link</span>
                  <button
                    onClick={handleCopyLink}
                    data-testid="copy-card-link-btn"
                    className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-medium transition"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{t.copyLink}</span>
                  </button>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Section: Email Campaign In-Page Preview Box */}
        <section className="mt-20 pt-16 border-t border-slate-800">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-2">Marketing Asset Package</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white" data-testid="email-section-title">
                {t.emailDesignTitle}
              </h2>
            </div>
            
            <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-xl border border-slate-800 self-start">
              <button
                onClick={() => setViewMode("mobile")}
                data-testid="view-mode-mobile-btn"
                className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition ${viewMode === 'mobile' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>{t.viewModeMobile}</span>
              </button>
              <button
                onClick={() => setViewMode("desktop")}
                data-testid="view-mode-desktop-btn"
                className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition ${viewMode === 'desktop' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>{t.viewModeDesktop}</span>
              </button>
            </div>
          </div>

          {/* Email Preview Frame Container */}
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-4 sm:p-8 flex flex-col items-center">
            
            {/* Mock Email Client Window Header */}
            <div className={`w-full transition-all duration-300 ${viewMode === 'mobile' ? 'max-w-sm' : 'max-w-4xl'}`}>
              <div className="bg-slate-950 rounded-t-xl border border-slate-800 p-3 flex items-center justify-between text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="ml-2 font-mono text-slate-500">qamar-campaign-kefir-250ml.html</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-slate-300 font-medium">HTML Email Preview</span>
                </div>
              </div>

              {/* Email Content Body */}
              <div className="bg-white text-slate-900 p-6 sm:p-10 rounded-b-xl shadow-inner space-y-6" data-testid="email-preview-content">
                
                {/* Email Header */}
                <div className="border-b border-slate-200 pb-4 flex justify-between items-start">
                  <div>
                    <span className="text-xs uppercase tracking-widest font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded">
                      قمر الشرق • Qamar Al Sharq
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-2">
                      🥛 جديدنا: كفير قمر الشرق 250 مل
                    </h3>
                  </div>
                  <div className="text-right text-xs text-slate-500 hidden sm:block">
                    <span>مخصص للحملات الإعلانية</span>
                    <br />
                    <span className="font-mono">فبراير 2026</span>
                  </div>
                </div>

                {/* Email Subject Line Box */}
                <div className="p-3 bg-slate-100 rounded-lg text-xs font-mono text-slate-700 border border-slate-200">
                  {t.emailSubject}
                </div>

                {/* Email Body Hero Image & Copy */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  <div className="rounded-xl overflow-hidden shadow-md bg-slate-100 h-64">
                    <img
                      src="https://images.unsplash.com/photo-1581868164904-77b124b80242?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MTN8MHwxfHNlYXJjaHwxfHxrZWZpciUyMGRhaXJ5JTIwZHJpbmslMjBib3R0bGUlMjBwcm9kdWN0fGVufDB8fHx8MTc5NTY2MjkzMnww&ixlib=rb-4.1.0&q=85"
                      alt="Kefir Jar"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-bold text-lg text-slate-900">
                      صحة جهازك الهضمي تبدأ من رشفة واحدة يومياً
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      يحتوي كفير قمر الشرق 250 مل على مزيج فريد من بكتيريا الحليب النافعة والخمائر الطبيعية. حجم مثالي للاستهلاك السريع أثناء التنقل أو بعد التمارين.
                    </p>
                    <div className="pt-2">
                      <span className="inline-block bg-emerald-600 text-white font-bold text-xs px-5 py-2.5 rounded-lg shadow">
                        اطلب المنتج الآن / اطلب عبر الموزعين
                      </span>
                    </div>
                  </div>
                </div>

                {/* Email Footer info */}
                <div className="border-t border-slate-200 pt-4 text-center text-xs text-slate-500">
                  <p>تلقيت هذا البريد بصفتك شريكاً أو عميلاً لشركة قمر الشرق للأغذية العضوية.</p>
                  <p className="mt-1">إلغاء الاشتراك | تحديث تفضيلات البريد</p>
                </div>

              </div>
            </div>

            {/* Download button underneath preview */}
            <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
              <Button
                onClick={handleDownloadZip}
                data-testid="download-zip-bottom-btn"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-8 py-3 rounded-xl flex items-center gap-3 shadow-lg"
              >
                <Download className="w-4 h-4" />
                <span>{t.downloadZip}</span>
              </Button>
              <span className="text-xs text-slate-400">
                الحجم: 2.4 ميجابايت • يتضمن صور عالية الدقة وملفات HTML جاهزة للـ Mailchimp و Sendgrid.
              </span>
            </div>

          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="mt-24 border-t border-slate-800 bg-slate-900/50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-start">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold">
              ق
            </div>
            <span className="text-sm font-semibold text-slate-300">{t.footerText}</span>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-400">
            <button onClick={handleCopyLink} className="hover:text-emerald-400 transition" data-testid="footer-share-link">
              {t.sharePage}
            </button>
            <span>•</span>
            <button onClick={handleDownloadZip} className="hover:text-emerald-400 transition" data-testid="footer-download-link">
              {t.downloadZip}
            </button>
          </div>
        </div>
      </footer>

      {/* Email Preview Dialog Modal */}
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="max-w-3xl bg-slate-900 border border-slate-800 text-slate-100 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-emerald-400">
              <Mail className="w-5 h-5" />
              <span>معاينة إضافية للحملة البريدية</span>
            </DialogTitle>
            <DialogDescription className="text-slate-400">
              {t.emailDesignTitle}
            </DialogDescription>
          </DialogHeader>

          <div className="bg-white text-slate-900 p-6 rounded-xl space-y-4 my-2">
            <div className="text-sm font-bold border-b pb-2 text-emerald-800">
              {t.emailSubject}
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              عزيزنا العميل أو شريك التسويق، نقدم لك تصميم البريد الإلكتروني الخاص بمنتج <strong>قمر الشرق كفير 250 مل</strong>. يمكنك تحميل ملف الـ ZIP لاستخدامه مباشرة في منصات الإرسال البريدي.
            </p>
            <div className="p-4 bg-slate-100 rounded-lg text-xs space-y-1 font-mono text-slate-600">
              <div>📁 qamar-kefir-250ml-email-kit/</div>
              <div className="pl-4">├── index.html (Responsive MJML/HTML)</div>
              <div className="pl-4">├── images/ (Bottle & Banner assets)</div>
              <div className="pl-4">└── README.txt (Instructions)</div>
            </div>
          </div>

          <DialogFooter className="flex sm:justify-between items-center gap-3">
            <Button
              variant="outline"
              onClick={() => setPreviewOpen(false)}
              className="border-slate-700 text-slate-300 hover:bg-slate-800"
            >
              إغلاق
            </Button>
            <Button
              onClick={() => {
                setPreviewOpen(false);
                handleDownloadZip();
              }}
              className="bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>{t.downloadZip}</span>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ProductPage />} />
          <Route path="*" element={<ProductPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

