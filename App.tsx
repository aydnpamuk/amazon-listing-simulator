import React, { useState } from "react";
import AmazonMockup from "./components/AmazonMockup";
import ControlPanel from "./components/ControlPanel";
import LandingPage from "./components/LandingPage";
import ErrorBoundary from "./components/ErrorBoundary";
import { ProductData } from "./types";
import { Sparkles, Key, ExternalLink, AlertTriangle } from "lucide-react";
import { hasApiKey as checkHasApiKey, setApiKey } from "./services/apiKeyStore";

const INITIAL_DATA: ProductData = {
  region: "US",
  title:
    "Fullstar Vegetable Chopper - Spiralizer Vegetable Slicer - Onion Chopper with Container - Pro Food Chopper - Black Slicer Dicer Cutter - 4 Blades",
  brand: "Fullstar",
  price: "24.99",
  originalPrice: "39.99",
  rating: 4.6,
  reviewCount: 104523,
  description:
    "Experience the ultimate kitchen convenience with our premium vegetable chopper.",
  bullets: [
    "Greatest functionality on the market - 4 interchangeable blades let you julienne, chop and slice vegetables with ease. Built-in chop lid lets you cut foods directly into the 1.2L collection tray without the mess of a knife and cutting board.",
    "Rust Resistant heavy-duty 420 stainless steel retains razor sharpness for crisp, smooth cutting and grating. Blades snap in and out with ease.",
    "Soft grip handle with rubberized tpu enhances leverage while the non-skid base ensures stability during use. Slice, dice, chop and cut fruits and vegetables safely and easily.",
    'BPA Free. This compact chopper measures just 10.58"L x 4.48"H x 4.48"W. It can be fully disassembled for easy cleaning on the top shelf of your dishwasher.',
    "Read the manual carefully - Please read the instruction manual provided with the Fullstar food chopper closely before use.",
  ],
  specifications: [
    { name: "Product Dimensions", value: "10.58 x 4.48 x 4.48 inches" },
    { name: "Item Weight", value: "1.06 pounds" },
    { name: "Manufacturer", value: "Fullstar" },
    { name: "Material", value: "Plastic, Stainless Steel" },
    { name: "Color", value: "Black" },
  ],
  mainImage:
    "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&w=600&q=80",
  imageMimeType: undefined,
  thumbnails: [
    "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1596265371388-43ed1a7df757?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1615486171448-4fd1eb950392?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1556910103-1c02745a872e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=600&q=80",
  ],
  videoUrl: undefined,
  variations: [
    { name: "Color", value: "Black" },
    { name: "Size", value: "4 in 1" },
  ],
  aPlusContent: [
    {
      id: "1",
      type: "hero",
      headline: "Quality features that make a difference",
      body: "Our multi-functional kitchen gadget is designed to simplify your meal prep. With sharp blades and a large catch container, cooking has never been easier.",
      imageUrl:
        "https://images.unsplash.com/photo-1556910103-1c02745a872e?auto=format&fit=crop&w=970&h=300&q=80",
    },
    {
      id: "2",
      type: "imageLeft",
      headline: "Stainless steel blades",
      body: "Rust resistant heavy-duty 420 stainless steel retains razor sharpness for crisp, smooth cutting and grating. Blades snap in and out with ease. Cut potatoes, tomatoes, cucumbers, carrots and more.",
      imageUrl:
        "https://images.unsplash.com/photo-1596265371388-43ed1a7df757?auto=format&fit=crop&w=300&h=300&q=80",
    },
    {
      id: "3",
      type: "imageRight",
      headline: "Safe and easy to use",
      body: "Soft grip handle with rubberized tpu enhances leverage while the non-skid base ensures stability during use. Slice, dice, chop and cut fruits and vegetables safely and easily, in half the time.",
      imageUrl:
        "https://images.unsplash.com/photo-1615486171448-4fd1eb950392?auto=format&fit=crop&w=300&h=300&q=80",
    },
  ],
  breadcrumbs: [
    { label: "Home & Kitchen", href: "#" },
    { label: "Kitchen & Dining", href: "#" },
    { label: "Kitchen Utensils & Gadgets", href: "#" },
  ],
  searchTerms:
    "vegetable chopper food chopper onion chopper dicer slicer kitchen gadget meal prep tool",
};

// Migrate old localStorage data to include new fields
function migrateData(saved: any): ProductData {
  const migrated: any = {
    ...INITIAL_DATA,
    ...saved,
    breadcrumbs: saved.breadcrumbs || INITIAL_DATA.breadcrumbs,
    searchTerms: saved.searchTerms ?? "",
  };
  // Remove fields that no longer exist in the data model
  delete migrated.badge;
  delete migrated.reviews;
  delete migrated.ratingDistribution;
  delete migrated.qanda;
  delete migrated.frequentlyBoughtTogether;
  delete migrated.delivery;
  delete migrated.subscribeAndSave;
  delete migrated.subscribeDiscount;
  delete migrated.stockStatus;
  delete migrated.stockCount;
  return migrated as ProductData;
}

export { INITIAL_DATA, migrateData };

function App() {
  const [productData, setProductData] = useState<ProductData>(INITIAL_DATA);
  const [hasKey, setHasKey] = useState<boolean>(checkHasApiKey());
  const [showLanding, setShowLanding] = useState<boolean>(true);
  const [apiKeyInput, setApiKeyInput] = useState<string>("");
  const [keyError, setKeyError] = useState<string>("");

  const handleSubmitKey = () => {
    const key = apiKeyInput.trim();
    if (!key) {
      setKeyError("Lütfen geçerli bir Gemini API anahtarı girin.");
      return;
    }
    if (key.length < 10) {
      setKeyError("API anahtarı çok kısa görünüyor. Lütfen kontrol edin.");
      return;
    }
    setApiKey(key);
    setHasKey(true);
    setKeyError("");
  };

  const handleSkipKey = () => {
    setHasKey(true);
  };

  if (showLanding) {
    return <LandingPage onStart={() => setShowLanding(false)} />;
  }

  if (!hasKey) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-200 p-4 font-sans">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 to-purple-500"></div>

          <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-indigo-100">
            <Sparkles className="w-8 h-8" />
          </div>

          <h1 className="text-2xl font-extrabold text-slate-800 mb-2 tracking-tight">
            Amazon A10 Simülatörü
          </h1>
          <p className="text-slate-500 mb-6 text-sm leading-relaxed font-medium">
            Yapay zeka (Gemini 3.1 Pro) destekli Amazon görsel oluşturma ve
            içerik optimizasyonu aracına hoş geldiniz. Başlamak için API
            anahtarınızı girin.
          </p>

          <div className="mb-6 text-left">
            <label className="block text-[12px] font-bold text-slate-600 mb-2">
              Gemini API Anahtarı
            </label>
            <input
              type="password"
              value={apiKeyInput}
              onChange={(e) => {
                setApiKeyInput(e.target.value);
                setKeyError("");
              }}
              onKeyDown={(e) => e.key === "Enter" && handleSubmitKey()}
              placeholder="AIzaSy... şeklinde anahtarınızı yapıştırın"
              className="w-full text-sm p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50 transition-all"
            />
            {keyError && (
              <div className="flex items-center mt-2 text-[11px] text-rose-600">
                <AlertTriangle className="w-3.5 h-3.5 mr-1 shrink-0" />
                {keyError}
              </div>
            )}
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 text-left">
            <p className="text-[12px] text-amber-800 mb-2 leading-relaxed">
              <strong>Önemli:</strong> Görsel düzenleme yeteneklerini
              kullanabilmek için faturalandırması etkinleştirilmiş (Paid GCP
              Project) bir API anahtarı kullanmalısınız.
            </p>
            <a
              href="https://ai.google.dev/gemini-api/docs/billing"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] font-bold text-amber-700 hover:text-amber-900 flex items-center w-fit transition-colors"
            >
              Faturalandırma Dokümantasyonu{" "}
              <ExternalLink className="w-3 h-3 ml-1" />
            </a>
          </div>

          <button
            onClick={handleSubmitKey}
            className="w-full flex items-center justify-center py-3.5 px-4 bg-slate-800 hover:bg-slate-900 text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 mb-3"
          >
            <Key className="w-5 h-5 mr-2 text-indigo-300" />
            API Anahtarı ile Başla
          </button>

          <button
            onClick={handleSkipKey}
            className="w-full text-sm text-slate-400 hover:text-slate-600 font-medium transition-colors py-2"
          >
            API anahtarı olmadan demo modunda devam et
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full flex flex-col md:flex-row overflow-hidden bg-white text-[#0F1111]">
      {/* Left Panel: Amazon Simulator */}
      <div className="w-full md:w-[65%] lg:w-[70%] h-full bg-white relative">
        <ErrorBoundary>
          <AmazonMockup data={productData} />
        </ErrorBoundary>
      </div>

      {/* Right Panel: Control Panel */}
      <div className="w-full md:w-[35%] lg:w-[30%] h-full z-20 shadow-[-4px_0_15px_-3px_rgba(0,0,0,0.1)]">
        <ErrorBoundary>
          <ControlPanel data={productData} onChange={setProductData} />
        </ErrorBoundary>
      </div>
    </div>
  );
}

export default App;
