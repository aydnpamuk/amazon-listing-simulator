import React, { useState, useMemo } from 'react';
import { ProductData, APlusModule, APlusImageItem, ComparisonColumn, AmazonRegion } from '../types';
import { editImageWithGemini, translateListingWithGemini } from '../services/geminiService';
import { migrateData } from '../App';
import {
  Upload, Wand2, Loader2, Layers, Image as ImageIcon,
  Images, ChevronDown, ChevronUp, Sparkles, Type, Trash2, PlusCircle,
  AlignLeft, AlertTriangle, Info, PlaySquare, X, FileText, Ruler, Save, Download, Grid, Table, Check, Globe,
  Search, GitBranch, Package
} from 'lucide-react';

import SearchTermsSection from './control-panel/SearchTermsSection';
import VariationsPanelSection from './control-panel/VariationsPanelSection';
import ExportSection from './control-panel/ExportSection';

interface ControlPanelProps {
  data: ProductData;
  onChange: (data: ProductData) => void;
}

const REGIONS: Record<AmazonRegion, { name: string, flag: string, langName: string, stopWords: string[] }> = {
  US: { name: 'ABD', flag: '🇺🇸', langName: 'İngilizce', stopWords: ['the', 'and', 'with', 'for', 'this'] },
  UK: { name: 'İngiltere', flag: '🇬🇧', langName: 'İngilizce', stopWords: ['the', 'and', 'with', 'for', 'this'] },
  AU: { name: 'Avustralya', flag: '🇦🇺', langName: 'İngilizce', stopWords: ['the', 'and', 'with', 'for', 'this'] },
  DE: { name: 'Almanya', flag: '🇩🇪', langName: 'Almanca', stopWords: ['und', 'die', 'der', 'mit', 'für', 'das'] },
  FR: { name: 'Fransa', flag: '🇫🇷', langName: 'Fransızca', stopWords: ['et', 'le', 'la', 'avec', 'pour', 'les'] },
  IT: { name: 'İtalya', flag: '🇮🇹', langName: 'İtalyanca', stopWords: ['e', 'il', 'la', 'con', 'per', 'di'] },
  ES: { name: 'İspanya', flag: '🇪🇸', langName: 'İspanyolca', stopWords: ['y', 'el', 'la', 'con', 'para', 'los'] },
  JP: { name: 'Japonya', flag: '🇯🇵', langName: 'Japonca', stopWords: ['の', 'に', 'は', 'を', 'と'] },
  TR: { name: 'Türkiye', flag: '🇹🇷', langName: 'Türkçe', stopWords: ['ve', 'ile', 'için', 'bir', 'bu'] }
};

type SectionId = 'gallery' | 'ai' | 'details' | 'bullets' | 'description' | 'specs' | 'aplus' | 'variations' | 'searchTerms' | 'export';

const CircularProgress = ({ score }: { score: number }) => {
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  let color = 'text-rose-500';
  if (score >= 90) color = 'text-emerald-500';
  else if (score >= 70) color = 'text-amber-500';
  return (
    <div className="relative flex items-center justify-center group cursor-help">
      <svg className="w-14 h-14 transform -rotate-90 drop-shadow-sm">
        <circle className="text-slate-200" strokeWidth="4" stroke="currentColor" fill="transparent" r={radius} cx="28" cy="28" />
        <circle className={`${color} transition-all duration-1000 ease-out`} strokeWidth="4" strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} strokeLinecap="round" stroke="currentColor" fill="transparent" r={radius} cx="28" cy="28" />
      </svg>
      <span className="absolute text-[13px] font-extrabold text-slate-800 tracking-tighter">{score}</span>
      <div className="absolute top-full right-0 mt-2 w-56 p-3 bg-slate-800 text-white text-[11px] rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
        <div className="font-bold mb-1">A10 Algoritma Skoru</div>
        Amazon Catalog Infrastructure standartlarına dayalı listing kalite puanınız. Başlık, görseller, bullet points, A+ içerik, açıklama, teknik özellikler ve arama terimleri değerlendirilir.
      </div>
    </div>
  );
};

const ControlPanel: React.FC<ControlPanelProps> = ({ data, onChange }) => {
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<SectionId | null>('details');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => { setToastMsg(msg); setTimeout(() => setToastMsg(null), 3000); };

  const handleSave = () => {
    try { localStorage.setItem('amazon-listing-data', JSON.stringify(data)); showToast('Kayıt başarıyla tarayıcıya eklendi!'); }
    catch { showToast('Hata: Görseller çok büyük olduğu için kota aşımı yaşandı.'); }
  };

  const handleLoad = () => {
    try {
      const saved = localStorage.getItem('amazon-listing-data');
      if (saved) { onChange(migrateData(JSON.parse(saved))); showToast('Kayıt başarıyla yüklendi!'); }
      else showToast('Kaydedilmiş veri bulunamadı.');
    } catch { showToast('Yükleme sırasında bir hata oluştu.'); }
  };

  const handleTranslate = async () => {
    const targetLang = REGIONS[data.region || 'US'].langName;
    setIsTranslating(true);
    try {
       const translated = await translateListingWithGemini(data.title, data.description, data.bullets, targetLang);
       const newBullets = [...data.bullets];
       for (let i = 0; i < Math.min(newBullets.length, translated.bullets.length); i++) newBullets[i] = translated.bullets[i];
       if (translated.bullets.length > newBullets.length) for (let i = newBullets.length; i < Math.min(5, translated.bullets.length); i++) newBullets.push(translated.bullets[i]);
       onChange({ ...data, title: translated.title, description: translated.description, bullets: newBullets });
       showToast(`İçerik başarıyla ${targetLang} diline çevrildi!`);
    } catch (err: any) { showToast("Çeviri hatası: " + err.message); }
    finally { setIsTranslating(false); }
  };

  const handleBrandChange = (newBrand: string) => {
    const oldBrand = data.brand || '';
    let restOfTitle = data.title || '';
    if (oldBrand && restOfTitle.toUpperCase().startsWith(oldBrand.toUpperCase())) restOfTitle = restOfTitle.substring(oldBrand.length).trimStart();
    const upperBrand = newBrand.toUpperCase();
    onChange({ ...data, brand: newBrand, title: upperBrand ? `${upperBrand} ${restOfTitle}` : restOfTitle });
  };

  const handleTitleRestChange = (newRestOfTitle: string) => {
    const upperBrand = data.brand ? data.brand.toUpperCase() : '';
    onChange({ ...data, title: upperBrand ? `${upperBrand} ${newRestOfTitle}` : newRestOfTitle });
  };

  // === A10 ALGORITHM SCORING ===
  // Based on Amazon Catalog Infrastructure standards:
  // Title (22), Gallery & Video (25), Bullets (18), A+ Content (12),
  // Description (8), Specs (8), Search Terms (7) = 100
  const healthCheck = useMemo(() => {
    let score = 0;
    const region = data.region || 'US';
    const isJapanese = region === 'JP';
    const issues = {
      title: [] as { type: 'error'|'warning', msg: string }[],
      description: [] as { type: 'error'|'warning', msg: string }[],
      specs: [] as { type: 'error'|'warning', msg: string }[],
      price: [] as { type: 'error'|'warning', msg: string }[],
      bullets: [] as { type: 'error'|'warning', msg: string }[],
      gallery: [] as { type: 'error'|'warning', msg: string }[],
      aplus: [] as { type: 'error'|'warning', msg: string }[],
      searchTerms: [] as { type: 'error'|'warning', msg: string }[],
    };

    const textContext = `${data.title} ${data.description} ${data.bullets.join(' ')}`.toLowerCase();
    let langMatches = 0;
    for (const word of REGIONS[region].stopWords) {
      if (isJapanese) { if (textContext.includes(word)) langMatches++; }
      else { if (new RegExp(`\\b${word}\\b`, 'i').test(textContext)) langMatches++; }
    }
    const hasCorrectLanguage = langMatches >= 1;

    // 1. TITLE (Max 22) — item_name compliance
    if (!data.title || data.title.trim().length === 0 || (data.brand && data.title.toUpperCase() === data.brand.toUpperCase())) {
        issues.title.push({ type: 'error', msg: 'Ürün başlığı (item_name) eksik veya sadece markadan oluşuyor.' });
    } else {
      const len = data.title.length;
      if (len >= 120 && len <= 200) score += 22;
      else if (len >= 80 && len < 120) { score += 14; issues.title.push({ type: 'warning', msg: 'Başlığa daha fazla anahtar kelime ekleyin (İdeal: 120-200 kr). Mobilde kesilmeyi önlemek için 200 karakteri aşmayın.' }); }
      else if (len > 200) { score += 8; issues.title.push({ type: 'error', msg: `Başlık ${len} karakter — Amazon limiti 200. Title policy violation riski.` }); }
      else { score += 4; issues.title.push({ type: 'error', msg: 'Başlık SEO indekslemesi için çok kısa (<80 kr).' }); }
      if (!data.brand || !data.title.toUpperCase().startsWith(data.brand.toUpperCase())) {
        issues.title.push({ type: 'error', msg: 'A9 Politikası: Başlık brand_name ile başlamalıdır.' });
        score -= 8;
      }
    }

    // 2. GALLERY & VIDEO (Max 25) — Image compliance
    const imgCount = data.thumbnails.filter(t => t && t.trim().length > 0).length;
    if (imgCount === 0) issues.gallery.push({ type: 'error', msg: 'main_image_url zorunludur (min 1600px, beyaz arka plan).' });
    else if (imgCount >= 7) score += 13;
    else if (imgCount >= 5) { score += 8; issues.gallery.push({ type: 'warning', msg: 'En az 7 görsel önerilir (other_image_url1-7).' }); }
    else { score += 4; issues.gallery.push({ type: 'error', msg: `Sadece ${imgCount} görsel var. Min 5, ideal 7+ görsel.` }); }
    if (data.videoUrl) score += 12;
    else issues.gallery.push({ type: 'warning', msg: 'Video eklemek dönüşümleri artırır (+9.7% CVR).' });

    // 3. BULLETS (Max 18) — bullet_point[1-5]
    const validBullets = data.bullets.filter(b => b.trim().length > 10);
    if (validBullets.length === 5) score += 10;
    else if (validBullets.length > 0) { score += Math.round(validBullets.length * 2); issues.bullets.push({ type: 'warning', msg: `5 bullet_point doldurulmalı. Şu an: ${validBullets.length}` }); }
    else issues.bullets.push({ type: 'error', msg: 'bullet_point alanları boş.' });
    if (validBullets.length > 0 && validBullets.every(b => b.length >= 50 && b.length <= 250)) score += 8;
    else if (validBullets.length > 0) { score += 3; issues.bullets.push({ type: 'warning', msg: 'Her bullet_point 50-250 karakter arası olmalı.' }); }

    // 4. A+ CONTENT (Max 12)
    if (data.aPlusContent.length >= 3) {
      score += 8;
      if (data.aPlusContent.some(m => m.type === 'comparison')) score += 4;
      else issues.aplus.push({ type: 'warning', msg: 'Kıyaslama Tablosu modülü eksik.' });
    } else if (data.aPlusContent.length > 0) { score += 4; issues.aplus.push({ type: 'warning', msg: 'En az 3 A+ modülü kullanın.' }); }
    else issues.aplus.push({ type: 'error', msg: 'A+ İçerik eksik.' });

    // 5. DESCRIPTION (Max 8) — product_description
    if (data.description && data.description.trim().length > 200) score += 8;
    else if (data.description && data.description.trim().length > 50) { score += 4; issues.description.push({ type: 'warning', msg: 'product_description >200 karakter olmalı.' }); }
    else issues.description.push({ type: 'error', msg: 'product_description eksik veya çok kısa.' });

    // 6. SPECS (Max 8) — Technical attributes
    const validSpecs = (data.specifications?.filter(s => s.name.trim() && s.value.trim()) || []).length;
    if (validSpecs >= 5) score += 8;
    else if (validSpecs >= 3) { score += 5; issues.specs.push({ type: 'warning', msg: 'En az 5 teknik özellik girin.' }); }
    else if (validSpecs > 0) { score += 2; issues.specs.push({ type: 'warning', msg: `Sadece ${validSpecs} teknik özellik var.` }); }
    else issues.specs.push({ type: 'error', msg: 'Teknik özellikler eksik.' });

    // 7. SEARCH TERMS (Max 7) — generic_keyword / search_terms
    const searchLen = (data.searchTerms || '').trim().length;
    if (searchLen >= 200) score += 7;
    else if (searchLen >= 100) { score += 5; issues.searchTerms.push({ type: 'warning', msg: 'Arama terimleri kısa. Max 250 byte kullanılabilir alan.' }); }
    else if (searchLen > 0) { score += 2; issues.searchTerms.push({ type: 'warning', msg: `generic_keyword sadece ${searchLen} karakter. Tüm alanı kullanın.` }); }
    else issues.searchTerms.push({ type: 'error', msg: 'generic_keyword / search_terms boş. Backend indeksleme kaybı.' });

    // PENALTIES
    if (!data.price || isNaN(parseFloat(data.price))) { issues.price.push({ type: 'error', msg: 'Geçerli bir satış fiyatı girin.' }); score -= 15; }
    if (!hasCorrectLanguage && textContext.trim().length > 50) { issues.title.push({ type: 'error', msg: `İçerik hedef marketplace dili (${REGIONS[region].langName}) ile uyumsuz!` }); score -= 25; }

    return { score: Math.max(0, Math.min(100, Math.round(score))), issues };
  }, [data]);

  const handleChange = (field: keyof ProductData, value: any) => onChange({ ...data, [field]: value });
  const handleBulletChange = (index: number, value: string) => { const b = [...data.bullets]; b[index] = value; onChange({ ...data, bullets: b }); };
  const handleSpecChange = (index: number, field: 'name' | 'value', value: string) => { const s = [...(data.specifications || [])]; s[index][field] = value; onChange({ ...data, specifications: s }); };
  const addSpec = () => onChange({ ...data, specifications: [...(data.specifications || []), { name: '', value: '' }] });
  const removeSpec = (i: number) => onChange({ ...data, specifications: (data.specifications || []).filter((_, idx) => idx !== i) });

  // A+ handlers
  const handleAPlusChange = (id: string, field: keyof APlusModule, value: string) => onChange({ ...data, aPlusContent: data.aPlusContent.map(m => m.id === id ? { ...m, [field]: value } : m) });
  const handleAPlusImageUpload = (id: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => onChange({ ...data, aPlusContent: data.aPlusContent.map(m => m.id === id ? { ...m, imageUrl: e.target?.result as string } : m) });
    reader.readAsDataURL(file);
  };
  const handleAPlusMultiImageChange = (id: string, index: number, field: keyof APlusImageItem, value: string) => {
    onChange({ ...data, aPlusContent: data.aPlusContent.map(m => { if (m.id !== id || m.type !== 'multiImage' || !m.images) return m; const imgs = [...m.images]; imgs[index] = { ...imgs[index], [field]: value }; return { ...m, images: imgs }; }) });
  };
  const handleAPlusMultiImageUpload = (id: string, index: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]; if (!file) return;
    const reader = new FileReader(); reader.onload = (e) => handleAPlusMultiImageChange(id, index, 'imageUrl', e.target?.result as string); reader.readAsDataURL(file);
  };
  const handleAPlusComparisonFeatureChange = (id: string, index: number, value: string) => {
    onChange({ ...data, aPlusContent: data.aPlusContent.map(m => { if (m.id !== id || m.type !== 'comparison') return m; const f = [...(m.comparisonFeatures || [])]; f[index] = value; return { ...m, comparisonFeatures: f }; }) });
  };
  const addAPlusComparisonFeature = (id: string) => {
    onChange({ ...data, aPlusContent: data.aPlusContent.map(m => { if (m.id !== id || m.type !== 'comparison') return m; return { ...m, comparisonFeatures: [...(m.comparisonFeatures || []), 'Yeni Özellik'], comparisonProducts: (m.comparisonProducts || []).map(p => ({ ...p, values: [...p.values, ''] })) }; }) });
  };
  const removeAPlusComparisonFeature = (id: string, index: number) => {
    onChange({ ...data, aPlusContent: data.aPlusContent.map(m => { if (m.id !== id || m.type !== 'comparison') return m; return { ...m, comparisonFeatures: (m.comparisonFeatures || []).filter((_, i) => i !== index), comparisonProducts: (m.comparisonProducts || []).map(p => ({ ...p, values: p.values.filter((_, i) => i !== index) })) }; }) });
  };
  const handleAPlusComparisonProductChange = (id: string, index: number, field: keyof ComparisonColumn, value: string) => {
    onChange({ ...data, aPlusContent: data.aPlusContent.map(m => { if (m.id !== id || m.type !== 'comparison') return m; const p = [...(m.comparisonProducts || [])]; p[index] = { ...p[index], [field]: value }; return { ...m, comparisonProducts: p }; }) });
  };
  const handleAPlusComparisonProductImageUpload = (id: string, index: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]; if (!file) return;
    const reader = new FileReader(); reader.onload = (e) => handleAPlusComparisonProductChange(id, index, 'imageUrl', e.target?.result as string); reader.readAsDataURL(file);
  };
  const handleAPlusComparisonValueChange = (id: string, pIdx: number, fIdx: number, value: string) => {
    onChange({ ...data, aPlusContent: data.aPlusContent.map(m => { if (m.id !== id || m.type !== 'comparison') return m; const prods = [...(m.comparisonProducts || [])]; const vals = [...prods[pIdx].values]; vals[fIdx] = value; prods[pIdx] = { ...prods[pIdx], values: vals }; return { ...m, comparisonProducts: prods }; }) });
  };
  const addAPlusComparisonProduct = (id: string) => {
    onChange({ ...data, aPlusContent: data.aPlusContent.map(m => { if (m.id !== id || m.type !== 'comparison') return m; return { ...m, comparisonProducts: [...(m.comparisonProducts || []), { productName: 'Yeni Ürün', imageUrl: 'https://placehold.co/100x100/f8fafc/94a3b8?text=Ürün', values: (m.comparisonFeatures || []).map(() => '') }] }; }) });
  };
  const removeAPlusComparisonProduct = (id: string, index: number) => {
    onChange({ ...data, aPlusContent: data.aPlusContent.map(m => { if (m.id !== id || m.type !== 'comparison') return m; return { ...m, comparisonProducts: (m.comparisonProducts || []).filter((_, i) => i !== index) }; }) });
  };
  const addAPlusModule = (type: APlusModule['type']) => {
    const mod: APlusModule = { id: Date.now().toString(), type, headline: 'Yeni Modül Başlığı', body: type === 'comparison' ? '' : 'Açıklama metnini buraya girin.',
      imageUrl: type === 'hero' ? 'https://placehold.co/970x300/f8fafc/94a3b8?text=Hero' : (type === 'imageLeft' || type === 'imageRight') ? 'https://placehold.co/300x300/f8fafc/94a3b8?text=Görsel' : undefined };
    if (type === 'multiImage') mod.images = [{ imageUrl: 'https://placehold.co/300x300/f8fafc/94a3b8?text=1', caption: 'Özellik 1' }, { imageUrl: 'https://placehold.co/300x300/f8fafc/94a3b8?text=2', caption: 'Özellik 2' }, { imageUrl: 'https://placehold.co/300x300/f8fafc/94a3b8?text=3', caption: 'Özellik 3' }];
    else if (type === 'comparison') { mod.comparisonFeatures = ['Özellik 1', 'Özellik 2']; mod.comparisonProducts = [{ productName: 'Bizim Ürün', imageUrl: 'https://placehold.co/100x100/f8fafc/94a3b8?text=Biz', values: ['✓', '✓'] }, { productName: 'Rakip Ürün', imageUrl: 'https://placehold.co/100x100/f8fafc/94a3b8?text=Rakip', values: ['No', 'No'] }]; }
    onChange({ ...data, aPlusContent: [...data.aPlusContent, mod] });
  };
  const removeAPlusModule = (id: string) => onChange({ ...data, aPlusContent: data.aPlusContent.filter(m => m.id !== id) });

  // Image handlers
  const handleImageUpload = (index: number, file: File) => {
    const reader = new FileReader();
    reader.onload = (evt) => {
      const result = evt.target?.result as string;
      const thumbs = [...data.thumbnails]; if (index >= thumbs.length) thumbs.push(result); else thumbs[index] = result;
      let mainImg = data.mainImage, mimeType = data.imageMimeType;
      if (index === 0) { const match = result.match(/^data:(image\/[a-zA-Z+.-]+);base64,(.*)$/); if (match) { mainImg = match[2]; mimeType = match[1]; } else { mainImg = result; mimeType = undefined; } }
      onChange({ ...data, thumbnails: thumbs, mainImage: mainImg, imageMimeType: mimeType });
    };
    reader.readAsDataURL(file);
  };
  const removeImageSlot = (i: number) => { if (i === 0) return; onChange({ ...data, thumbnails: data.thumbnails.filter((_, idx) => idx !== i) }); };
  const handleVideoUpload = (file: File) => onChange({ ...data, videoUrl: URL.createObjectURL(file) });
  const removeVideo = () => onChange({ ...data, videoUrl: undefined });

  const handleAiEdit = async (promptToUse?: string) => {
    const finalPrompt = promptToUse || aiPrompt;
    if (!data.imageMimeType) return setError('Lütfen geçerli bir ana resim yükleyin.');
    if (!finalPrompt.trim()) return setError('Lütfen bir komut girin.');
    setIsGenerating(true); setError(null);
    try {
      const newBase64 = await editImageWithGemini({ base64Image: data.mainImage, mimeType: data.imageMimeType, prompt: finalPrompt });
      const newDataUrl = `data:image/jpeg;base64,${newBase64}`;
      const thumbs = [...data.thumbnails]; thumbs[0] = newDataUrl;
      onChange({ ...data, mainImage: newBase64, imageMimeType: 'image/jpeg', thumbnails: thumbs });
      if (!promptToUse) setAiPrompt('');
      setActiveSection('gallery');
    } catch (err: any) { setError(err.message || 'Resim düzenlenirken hata oluştu.'); }
    finally { setIsGenerating(false); }
  };

  // UI helpers
  const IssueBadge = ({ section }: { section: keyof typeof healthCheck.issues }) => {
    const iss = healthCheck.issues[section]; if (!iss) return null;
    if (iss.some(i => i.type === 'error')) return <div className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />;
    if (iss.some(i => i.type === 'warning')) return <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />;
    return <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />;
  };
  const IssueList = ({ section }: { section: keyof typeof healthCheck.issues }) => {
    const items = healthCheck.issues[section]; if (!items || items.length === 0) return null;
    return (<div className="mt-3 space-y-2 mb-4">{items.map((issue, idx) => (
      <div key={idx} className={`flex items-start text-[11px] font-medium p-3 rounded-lg border ${issue.type === 'error' ? 'bg-rose-50 border-rose-100 text-rose-700' : 'bg-amber-50 border-amber-100 text-amber-700'}`}>
        {issue.type === 'error' ? <AlertTriangle className="w-4 h-4 mr-2 shrink-0" /> : <Info className="w-4 h-4 mr-2 shrink-0" />}
        <span className="leading-tight">{issue.msg}</span>
      </div>))}</div>);
  };
  const AccordionHeader = ({ id, icon: Icon, title, description, badgeKey }: { id: SectionId, icon: any, title: string, description?: string, badgeKey?: keyof typeof healthCheck.issues }) => (
    <button onClick={() => setActiveSection(activeSection === id ? null : id)} className={`w-full flex items-center justify-between p-4 bg-white hover:bg-slate-50 transition-all border-b border-slate-100 ${activeSection === id ? 'text-indigo-600' : 'text-slate-700'}`}>
      <div className="flex items-center">
        <div className={`relative p-2 rounded-xl mr-3 shadow-sm transition-colors ${activeSection === id ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-50 border border-slate-200 text-slate-500'}`}>
           <Icon className="w-4 h-4" />
           {badgeKey && <div className="absolute -top-1 -right-1"><IssueBadge section={badgeKey} /></div>}
        </div>
        <div className="text-left">
          <div className="font-bold text-[13px] leading-tight">{title}</div>
          {description && <div className="text-[11px] text-slate-400 mt-0.5">{description}</div>}
        </div>
      </div>
      {activeSection === id ? <ChevronUp className="w-4 h-4 text-indigo-400" /> : <ChevronDown className="w-4 h-4 text-slate-300" />}
    </button>
  );

  const currencySymbol = { US: '$', UK: '£', DE: '€', FR: '€', IT: '€', ES: '€', JP: '¥', AU: 'A$', TR: '₺' }[data.region || 'US'];

  return (
    <div className="flex flex-col h-full bg-[#F8FAFC] border-l border-slate-200 shadow-2xl overflow-y-auto custom-scrollbar relative">
      {/* Header */}
      <div className="bg-white/90 backdrop-blur-md px-5 py-4 border-b border-slate-200 sticky top-0 z-20 shadow-sm flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-[17px] font-extrabold text-slate-800 flex items-center tracking-tight leading-none mb-1">
              <Sparkles className="w-4 h-4 mr-1.5 text-indigo-600" /> Seller Premium
            </h2>
            <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Catalog Infrastructure Panel</p>
          </div>
          <CircularProgress score={healthCheck.score} />
        </div>
        <div className="flex gap-2">
           <select value={data.region || 'US'} onChange={(e) => onChange({...data, region: e.target.value as AmazonRegion})} className="flex-1 py-1.5 px-2 text-[12px] bg-slate-100 border border-slate-200 rounded-lg outline-none font-bold text-slate-700 shadow-sm hover:border-indigo-400 transition-colors cursor-pointer">
             {Object.entries(REGIONS).map(([key, val]) => <option key={key} value={key}>{val.flag} {val.name}</option>)}
           </select>
           <button onClick={handleTranslate} disabled={isTranslating} className="bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-lg text-[11px] font-bold hover:bg-indigo-100 flex items-center transition-colors shadow-sm disabled:opacity-50">
             {isTranslating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Globe className="w-4 h-4 mr-1.5" />}
             {isTranslating ? 'Çeviriliyor...' : 'AI Çevir'}
           </button>
        </div>
        <div className="flex gap-2">
          <button onClick={handleSave} className="flex-1 flex items-center justify-center py-2 bg-slate-50 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-100 border border-slate-200 transition-colors shadow-sm"><Save className="w-4 h-4 mr-1.5" /> Kaydet</button>
          <button onClick={handleLoad} className="flex-1 flex items-center justify-center py-2 bg-slate-50 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-100 border border-slate-200 transition-colors shadow-sm"><Download className="w-4 h-4 mr-1.5" /> Yükle</button>
        </div>
      </div>

      <div className="p-3 space-y-3 pb-20">
        {/* Gallery */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
           <AccordionHeader id="gallery" badgeKey="gallery" icon={Images} title="Medya Galerisi" description="main_image_url + other_image_url" />
           {activeSection === 'gallery' && (
             <div className="p-5 bg-slate-50/50">
               <IssueList section="gallery" />
               <div className="grid grid-cols-3 gap-3">
                 {data.thumbnails.map((thumb, idx) => (
                    <div key={idx} className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col overflow-hidden relative group">
                      <div className="w-full aspect-square bg-slate-50 flex items-center justify-center relative p-1">
                        <img src={thumb} className="max-w-full max-h-full object-contain" alt={`Image ${idx + 1}`} />
                        {idx === 0 && <span className="absolute top-1 left-1 bg-amber-400 text-white text-[8px] font-bold px-1.5 py-0.5 rounded shadow-sm">MAIN</span>}
                        {idx !== 0 && <button onClick={() => removeImageSlot(idx)} className="absolute top-1 right-1 bg-rose-500 text-white p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity"><X className="w-3 h-3" /></button>}
                      </div>
                      <div className="flex divide-x divide-slate-100 border-t border-slate-100">
                         <input type="file" accept="image/*" id={`thumb-upload-${idx}`} className="hidden" onChange={(e) => { if(e.target.files?.[0]) handleImageUpload(idx, e.target.files[0]); }} />
                         <label htmlFor={`thumb-upload-${idx}`} className="w-full flex justify-center items-center py-2 bg-slate-100 hover:bg-indigo-50 text-indigo-600 text-[10px] font-bold cursor-pointer transition-colors">Değiştir</label>
                         {idx === 0 && <button onClick={() => setActiveSection('ai')} className="w-full flex justify-center items-center py-2 bg-slate-100 hover:bg-purple-50 text-purple-600 text-[10px] font-bold cursor-pointer transition-colors"><Wand2 className="w-3 h-3 mr-1" /> AI</button>}
                      </div>
                    </div>
                 ))}
                 {data.thumbnails.length < 8 && (
                    <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center p-4">
                       <input type="file" accept="image/*" id="thumb-upload-new" className="hidden" onChange={(e) => { if(e.target.files?.[0]) handleImageUpload(data.thumbnails.length, e.target.files[0]); }} />
                       <label htmlFor="thumb-upload-new" className="flex flex-col items-center cursor-pointer text-slate-400 hover:text-indigo-500 transition-colors w-full h-full justify-center"><PlusCircle className="w-6 h-6 mb-1" /><span className="text-[10px] font-bold">Görsel Ekle</span></label>
                    </div>
                 )}
               </div>
               <div className="mt-4 pt-4 border-t border-slate-200">
                  <h4 className="text-[12px] font-bold text-slate-700 mb-2 flex items-center"><PlaySquare className="w-4 h-4 mr-1 text-slate-400" /> Ürün Videosu</h4>
                  {data.videoUrl ? (
                     <div className="flex items-center gap-3 bg-white p-2 rounded-xl border border-slate-200">
                        <video src={data.videoUrl} className="w-16 h-16 object-cover rounded-lg bg-black" />
                        <div className="flex-1"><div className="text-[11px] font-bold text-slate-700">video.mp4</div><button onClick={removeVideo} className="text-[10px] text-rose-500 font-bold mt-1 hover:underline">Kaldır</button></div>
                     </div>
                  ) : (
                     <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center p-4">
                       <input type="file" accept="video/*" id="video-upload" className="hidden" onChange={(e) => { if(e.target.files?.[0]) handleVideoUpload(e.target.files[0]); }} />
                       <label htmlFor="video-upload" className="flex flex-col items-center cursor-pointer text-slate-400 hover:text-indigo-500 transition-colors w-full"><Upload className="w-6 h-6 mb-1" /><span className="text-[10px] font-bold">Video Yükle</span></label>
                    </div>
                  )}
               </div>
             </div>
           )}
        </div>

        {/* AI Editor */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
           <AccordionHeader id="ai" icon={Wand2} title="AI Görsel Asistanı" description="Gemini ile düzenleme" />
           {activeSection === 'ai' && (
             <div className="p-5 bg-slate-50/50">
               <div className="flex items-center gap-3 mb-4">
                  <div className="w-16 h-16 bg-slate-100 rounded-lg border border-slate-200 p-1 flex-shrink-0">
                     {data.mainImage ? <img src={`data:${data.imageMimeType || 'image/jpeg'};base64,${data.mainImage}`} className="w-full h-full object-contain" alt="Main" /> : <ImageIcon className="w-full h-full text-slate-300" />}
                  </div>
                  <div><div className="text-[12px] font-bold text-slate-700 mb-0.5">Ana Görsel</div><div className="text-[10px] text-slate-500">Arka planı değiştirin, öğeler ekleyin.</div></div>
               </div>
               <div className="space-y-3">
                  <textarea value={aiPrompt} onChange={(e) => setAiPrompt(e.target.value)} placeholder="Örn: Ürünü lüks bir mutfak tezgahına yerleştir..." className="w-full text-sm p-3 bg-white border border-slate-200 rounded-xl outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-50 resize-none h-24" />
                  {error && <div className="text-[11px] text-rose-600 bg-rose-50 p-2 rounded-lg border border-rose-100 flex items-start"><AlertTriangle className="w-4 h-4 mr-1.5 shrink-0" /> {error}</div>}
                  <button onClick={() => handleAiEdit()} disabled={isGenerating || !data.imageMimeType || !aiPrompt.trim()} className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-xl text-sm font-bold shadow-md shadow-purple-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center">
                     {isGenerating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
                     {isGenerating ? 'Üretiliyor...' : 'Sihri Başlat'}
                  </button>
               </div>
             </div>
           )}
        </div>

        {/* Details */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
           <AccordionHeader id="details" badgeKey="title" icon={Type} title="Temel Bilgiler" description="item_name, brand_name, price" />
           {activeSection === 'details' && (
             <div className="p-5 bg-slate-50/50 space-y-4">
               <IssueList section="title" /><IssueList section="price" />
               <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1.5 flex justify-between"><span>item_name (SEO Başlık)</span><span className={`${data.title.length > 200 ? 'text-rose-500' : 'text-slate-400'}`}>{data.title.length}/200</span></label>
                  <div className="flex bg-white border border-slate-200 rounded-xl overflow-hidden focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-50 transition-all">
                     <div className="bg-slate-50 border-r border-slate-200 p-3 text-sm font-bold text-slate-700 flex items-center justify-center text-center min-w-[80px] max-w-[140px] break-words shrink-0 select-none">{data.brand ? data.brand.toUpperCase() : 'Marka'}</div>
                     <textarea value={data.brand && data.title.toUpperCase().startsWith(data.brand.toUpperCase()) ? data.title.substring(data.brand.length).trimStart() : data.title} onChange={(e) => handleTitleRestChange(e.target.value)} className="w-full text-sm p-3 outline-none h-20 resize-none bg-white text-slate-800" placeholder="Başlığın geri kalan kısmı..." />
                  </div>
               </div>
               <div className="grid grid-cols-2 gap-3">
                  <div><label className="block text-[11px] font-bold text-slate-600 mb-1.5">brand_name</label><input type="text" value={data.brand} onChange={(e) => handleBrandChange(e.target.value)} className="w-full text-sm p-2.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-indigo-400 font-bold text-slate-800" /></div>
                  <div><label className="block text-[11px] font-bold text-slate-600 mb-1.5">Fiyat ({currencySymbol})</label><input type="text" value={data.price} onChange={(e) => handleChange('price', e.target.value)} className="w-full text-sm p-2.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-indigo-400 text-rose-600 font-bold" /></div>
               </div>
               <div className="grid grid-cols-2 gap-3">
                  <div><label className="block text-[11px] font-bold text-slate-600 mb-1.5">Orijinal Fiyat ({currencySymbol})</label><input type="text" value={data.originalPrice} onChange={(e) => handleChange('originalPrice', e.target.value)} className="w-full text-sm p-2.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-indigo-400 line-through text-slate-500" /></div>
                  <div><label className="block text-[11px] font-bold text-slate-600 mb-1.5">Puan</label><input type="number" step="0.1" max="5" min="0" value={data.rating} onChange={(e) => handleChange('rating', parseFloat(e.target.value))} className="w-full text-sm p-2.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-indigo-400" /></div>
               </div>
               <div><label className="block text-[11px] font-bold text-slate-600 mb-1.5">Yorum Sayısı</label><input type="number" min="0" value={data.reviewCount} onChange={(e) => handleChange('reviewCount', parseInt(e.target.value) || 0)} className="w-full text-sm p-2.5 bg-white border border-slate-200 rounded-lg outline-none focus:border-indigo-400" /></div>
             </div>
           )}
        </div>

        {/* Bullets */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
           <AccordionHeader id="bullets" badgeKey="bullets" icon={AlignLeft} title="bullet_point[1-5]" description="Vurgulanan özellikler" />
           {activeSection === 'bullets' && (
             <div className="p-5 bg-slate-50/50 space-y-3"><IssueList section="bullets" />
               {data.bullets.map((bullet, idx) => (<div key={idx} className="relative group"><span className="absolute top-2.5 left-2.5 w-5 h-5 bg-slate-200 text-slate-500 rounded-md flex items-center justify-center text-[10px] font-bold">{idx + 1}</span><textarea value={bullet} onChange={(e) => handleBulletChange(idx, e.target.value)} className="w-full text-sm p-3 pl-10 bg-white border border-slate-200 rounded-xl outline-none focus:border-indigo-400 min-h-[60px]" placeholder={`bullet_point${idx + 1}...`} /><div className="text-right text-[10px] text-slate-400 mt-0.5">{bullet.length}/250</div></div>))}
             </div>
           )}
        </div>

        {/* Description */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
           <AccordionHeader id="description" badgeKey="description" icon={FileText} title="product_description" description="Detaylı ürün açıklaması" />
           {activeSection === 'description' && (<div className="p-5 bg-slate-50/50"><IssueList section="description" /><textarea value={data.description} onChange={(e) => handleChange('description', e.target.value)} className="w-full text-sm p-4 bg-white border border-slate-200 rounded-xl outline-none focus:border-indigo-400 h-40" placeholder="Detaylı product_description..." /></div>)}
        </div>

        {/* Specs */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
           <AccordionHeader id="specs" badgeKey="specs" icon={Ruler} title="Teknik Özellikler" description="Boyut, ağırlık, malzeme" />
           {activeSection === 'specs' && (
             <div className="p-5 bg-slate-50/50"><IssueList section="specs" />
               <div className="space-y-2 mb-4">{(data.specifications || []).map((spec, idx) => (<div key={idx} className="flex gap-2"><input type="text" value={spec.name} onChange={(e) => handleSpecChange(idx, 'name', e.target.value)} placeholder="Örn: Renk" className="w-1/3 text-[12px] p-2 bg-white border border-slate-200 rounded-lg outline-none focus:border-indigo-400" /><input type="text" value={spec.value} onChange={(e) => handleSpecChange(idx, 'value', e.target.value)} placeholder="Örn: Siyah" className="flex-1 text-[12px] p-2 bg-white border border-slate-200 rounded-lg outline-none focus:border-indigo-400" /><button onClick={() => removeSpec(idx)} className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg"><Trash2 className="w-4 h-4" /></button></div>))}</div>
               <button onClick={addSpec} className="flex items-center text-[12px] font-bold text-indigo-600 hover:text-indigo-700"><PlusCircle className="w-4 h-4 mr-1" /> Özellik Ekle</button>
             </div>
           )}
        </div>

        {/* A+ Content */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
           <AccordionHeader id="aplus" badgeKey="aplus" icon={Layers} title="A+ Premium İçerik" description="Zengin medya modülleri" />
           {activeSection === 'aplus' && (
             <div className="p-5 bg-slate-50/50 space-y-6"><IssueList section="aplus" />
               <div className="flex flex-wrap gap-2">
                  <button onClick={() => addAPlusModule('hero')} className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-[11px] font-bold text-slate-600 hover:border-indigo-400 hover:text-indigo-600 transition-colors">+ Hero</button>
                  <button onClick={() => addAPlusModule('imageLeft')} className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-[11px] font-bold text-slate-600 hover:border-indigo-400 hover:text-indigo-600 transition-colors">+ Görsel Sol</button>
                  <button onClick={() => addAPlusModule('imageRight')} className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-[11px] font-bold text-slate-600 hover:border-indigo-400 hover:text-indigo-600 transition-colors">+ Görsel Sağ</button>
                  <button onClick={() => addAPlusModule('multiImage')} className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-[11px] font-bold text-slate-600 hover:border-indigo-400 hover:text-indigo-600 transition-colors flex items-center"><Grid className="w-3 h-3 mr-1" /> + Çoklu</button>
                  <button onClick={() => addAPlusModule('comparison')} className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-[11px] font-bold text-slate-600 hover:border-indigo-400 hover:text-indigo-600 transition-colors flex items-center"><Table className="w-3 h-3 mr-1" /> + Kıyaslama</button>
               </div>
               <div className="space-y-4">
                  {data.aPlusContent.map((module) => (
                     <div key={module.id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm relative group">
                        <div className="absolute top-2 right-2 flex items-center gap-2">
                           <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">{module.type}</span>
                           <button onClick={() => removeAPlusModule(module.id)} className="text-rose-400 hover:text-rose-600 bg-rose-50 hover:bg-rose-100 p-1.5 rounded-md transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                        </div>
                        {(module.type === 'hero' || module.type === 'imageLeft' || module.type === 'imageRight') && (
                          <div className="space-y-3 mt-4">
                             <div><label className="block text-[11px] font-bold text-slate-600 mb-1">Başlık</label><input type="text" value={module.headline} onChange={(e) => handleAPlusChange(module.id, 'headline', e.target.value)} className="w-full text-sm p-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-indigo-400" /></div>
                             <div><label className="block text-[11px] font-bold text-slate-600 mb-1">Açıklama</label><textarea value={module.body} onChange={(e) => handleAPlusChange(module.id, 'body', e.target.value)} className="w-full text-sm p-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-indigo-400 min-h-[80px]" /></div>
                             <div><label className="block text-[11px] font-bold text-slate-600 mb-1">Görsel</label><div className="flex gap-4 items-center">{module.imageUrl && <img src={module.imageUrl} className="h-16 w-auto object-contain bg-slate-50 border border-slate-200 rounded" alt="" />}<input type="file" accept="image/*" id={`aplus-img-${module.id}`} className="hidden" onChange={(e) => handleAPlusImageUpload(module.id, e)} /><label htmlFor={`aplus-img-${module.id}`} className="px-3 py-1.5 bg-indigo-50 text-indigo-600 text-[11px] font-bold rounded-lg cursor-pointer hover:bg-indigo-100 transition-colors">Dosya Seç</label></div></div>
                          </div>
                        )}
                        {module.type === 'multiImage' && (
                          <div className="space-y-4 mt-4">
                             <div><label className="block text-[11px] font-bold text-slate-600 mb-1">Başlık</label><input type="text" value={module.headline} onChange={(e) => handleAPlusChange(module.id, 'headline', e.target.value)} className="w-full text-sm p-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-indigo-400" /></div>
                             <div><label className="block text-[11px] font-bold text-slate-600 mb-1">Açıklama</label><textarea value={module.body} onChange={(e) => handleAPlusChange(module.id, 'body', e.target.value)} className="w-full text-sm p-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-indigo-400" rows={2} /></div>
                             <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                {module.images?.map((img, i) => (
                                   <div key={i} className="border border-slate-200 rounded-lg p-2 bg-slate-50">
                                      <label className="cursor-pointer block mb-2 relative group"><div className="w-full aspect-square bg-white border border-slate-200 rounded overflow-hidden flex items-center justify-center"><img src={img.imageUrl} className="max-w-full max-h-full object-contain" alt="" /></div><div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity rounded"><span className="text-white text-[10px] font-bold px-2 py-1 bg-black/50 rounded">Değiştir</span></div><input type="file" accept="image/*" className="hidden" onChange={(e) => handleAPlusMultiImageUpload(module.id, i, e)} /></label>
                                      <input type="text" value={img.caption} onChange={(e) => handleAPlusMultiImageChange(module.id, i, 'caption', e.target.value)} className="w-full text-[11px] p-1.5 border border-slate-200 rounded outline-none focus:border-indigo-400 text-center font-medium" placeholder="Açıklama" />
                                   </div>
                                ))}
                             </div>
                          </div>
                        )}
                        {module.type === 'comparison' && (
                          <div className="space-y-4 mt-4">
                             <div><label className="block text-[11px] font-bold text-slate-600 mb-1">Tablo Başlığı</label><input type="text" value={module.headline} onChange={(e) => handleAPlusChange(module.id, 'headline', e.target.value)} className="w-full text-sm p-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-indigo-400" /></div>
                             <div className="overflow-x-auto border border-slate-200 rounded-lg shadow-sm">
                                <table className="w-full text-left text-sm whitespace-nowrap bg-white">
                                   <thead className="bg-slate-50 border-b border-slate-200"><tr>
                                      <th className="p-3 min-w-[150px] bg-slate-100 border-r border-slate-200"><button onClick={() => addAPlusComparisonFeature(module.id)} className="text-[11px] flex items-center text-indigo-600 font-bold bg-white px-2 py-1 rounded border border-indigo-100 shadow-sm w-full justify-center"><PlusCircle className="w-3.5 h-3.5 mr-1" /> Satır Ekle</button></th>
                                      {module.comparisonProducts?.map((prod, pIdx) => (
                                         <th key={pIdx} className="p-3 border-r border-slate-200 min-w-[130px] align-top relative group">
                                            <button onClick={() => removeAPlusComparisonProduct(module.id, pIdx)} className="absolute top-1 right-1 text-rose-400 hover:text-rose-600 bg-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"><Trash2 className="w-3 h-3" /></button>
                                            <div className="flex flex-col gap-2 items-center"><label className="cursor-pointer block relative"><div className="w-16 h-16 bg-white border border-slate-200 rounded overflow-hidden flex items-center justify-center p-1"><img src={prod.imageUrl} className="max-w-full max-h-full object-contain" alt="" /></div><input type="file" accept="image/*" className="hidden" onChange={(e) => handleAPlusComparisonProductImageUpload(module.id, pIdx, e)} /></label><input type="text" value={prod.productName} onChange={(e) => handleAPlusComparisonProductChange(module.id, pIdx, 'productName', e.target.value)} className="w-full text-[11px] p-1.5 border border-slate-200 rounded text-center font-bold outline-none focus:border-indigo-400 bg-white" /></div>
                                         </th>
                                      ))}
                                      <th className="p-3 bg-slate-50 text-center w-[80px]"><button onClick={() => addAPlusComparisonProduct(module.id)} className="w-8 h-8 flex items-center justify-center rounded-full bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-all mx-auto shadow-sm"><PlusCircle className="w-4 h-4" /></button></th>
                                   </tr></thead>
                                   <tbody>{module.comparisonFeatures?.map((feat, fIdx) => (
                                      <tr key={fIdx} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                                         <td className="p-2 border-r border-slate-200 bg-slate-50/50"><div className="flex items-center gap-1.5"><button onClick={() => removeAPlusComparisonFeature(module.id, fIdx)} className="text-rose-400 hover:text-rose-600 p-1"><Trash2 className="w-3.5 h-3.5" /></button><input type="text" value={feat} onChange={(e) => handleAPlusComparisonFeatureChange(module.id, fIdx, e.target.value)} className="w-full text-[11px] font-bold p-1.5 border border-transparent hover:border-slate-200 bg-transparent focus:bg-white rounded outline-none focus:border-indigo-400" /></div></td>
                                         {module.comparisonProducts?.map((prod, pIdx) => (<td key={pIdx} className="p-2 border-r border-slate-100 text-center"><input type="text" value={prod.values[fIdx] || ''} onChange={(e) => handleAPlusComparisonValueChange(module.id, pIdx, fIdx, e.target.value)} className="w-[80%] text-[11px] p-1.5 border border-slate-200 rounded text-center outline-none focus:border-indigo-400" placeholder="✓ / No" /></td>))}
                                         <td className="bg-slate-50"></td>
                                      </tr>
                                   ))}</tbody>
                                </table>
                             </div>
                          </div>
                        )}
                     </div>
                  ))}
                  {data.aPlusContent.length === 0 && <div className="text-center py-8 text-slate-400 text-sm font-medium">Henüz A+ modülü eklemediniz.</div>}
               </div>
             </div>
           )}
        </div>

        {/* Variations */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
           <AccordionHeader id="variations" icon={GitBranch} title="Varyasyonlar" description="variation_theme attributes" />
           {activeSection === 'variations' && <VariationsPanelSection data={data} onChange={onChange} />}
        </div>

        {/* Search Terms */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
           <AccordionHeader id="searchTerms" badgeKey="searchTerms" icon={Search} title="generic_keyword" description="Backend arama terimleri (max 250 byte)" />
           {activeSection === 'searchTerms' && <SearchTermsSection data={data} onChange={onChange} />}
        </div>

        {/* Export */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
           <AccordionHeader id="export" icon={Package} title="Dışa Aktar" description="Amazon Flat File formatı" />
           {activeSection === 'export' && <ExportSection data={data} />}
        </div>
      </div>

      {toastMsg && <div className="fixed bottom-6 right-6 bg-slate-800 text-white px-4 py-3 rounded-xl shadow-xl flex items-center text-sm font-bold z-50 animate-bounce"><Check className="w-4 h-4 mr-2 text-emerald-400" /> {toastMsg}</div>}
      <style dangerouslySetInnerHTML={{__html: `.custom-scrollbar::-webkit-scrollbar{width:6px}.custom-scrollbar::-webkit-scrollbar-track{background:transparent}.custom-scrollbar::-webkit-scrollbar-thumb{background:#cbd5e1;border-radius:10px}.custom-scrollbar::-webkit-scrollbar-thumb:hover{background:#94a3b8}`}} />
    </div>
  );
};

export default ControlPanel;
