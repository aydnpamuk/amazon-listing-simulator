import React, { useState } from 'react';
import { ProductData } from '../types';
import { sanitizeHtml } from '../services/sanitize';
import { Search, ShoppingCart, Menu, ChevronRight, MapPin, Share, Lock, ShieldCheck, Play, Check } from 'lucide-react';
import StarRating from './amazon-mockup/StarRating';
import ImageZoom from './amazon-mockup/ImageZoom';
import AmazonFooter from './amazon-mockup/AmazonFooter';

interface AmazonMockupProps {
  data: ProductData;
}

const AmazonMockup: React.FC<AmazonMockupProps> = ({ data }) => {
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);

  const regionInfo = {
    US: { symbol: '$', loc: 'New York 10001', domain: 'Amazon.com', code: 'EN' },
    UK: { symbol: '£', loc: 'London SW1A', domain: 'Amazon.co.uk', code: 'EN' },
    DE: { symbol: '€', loc: 'Berlin 10115', domain: 'Amazon.de', code: 'DE' },
    FR: { symbol: '€', loc: 'Paris 75001', domain: 'Amazon.fr', code: 'FR' },
    IT: { symbol: '€', loc: 'Rome 00100', domain: 'Amazon.it', code: 'IT' },
    ES: { symbol: '€', loc: 'Madrid 28001', domain: 'Amazon.es', code: 'ES' },
    JP: { symbol: '¥', loc: 'Tokyo 100-0001', domain: 'Amazon.co.jp', code: 'JP' },
    AU: { symbol: 'A$', loc: 'Sydney 2000', domain: 'Amazon.com.au', code: 'EN' },
    TR: { symbol: '₺', loc: 'Istanbul 34000', domain: 'Amazon.com.tr', code: 'TR' }
  }[data.region || 'US'];

  const priceParts = data.price.split('.');
  const wholePrice = priceParts[0];
  const decimalPrice = priceParts[1] || '00';
  const isJP = data.region === 'JP';
  const isVideoActive = activeMediaIndex === data.thumbnails.length && data.videoUrl;

  return (
    <div className="flex flex-col h-full bg-white overflow-y-auto w-full custom-scrollbar text-[#0F1111] font-amazon">
      {/* Amazon Header */}
      <header className="bg-[#131921] text-white flex flex-col z-10">
        <div className="flex items-center justify-between p-2 px-4">
          <div className="flex items-center space-x-4">
            <div className="text-2xl font-bold tracking-tighter mt-1 hover:border-white border border-transparent p-1 cursor-pointer">amazon</div>
          </div>

          <div className="flex items-center hover:border-white border border-transparent p-1 cursor-pointer">
             <MapPin className="w-4 h-4 mr-1 text-gray-300" />
             <div className="text-sm leading-tight">
               <div className="text-[#CCCCCC] text-xs">Deliver to</div>
               <div className="font-bold">{regionInfo.loc}</div>
             </div>
          </div>

          <div className="flex-1 max-w-4xl mx-4 flex rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-[#F90]">
            <div className="bg-[#f3f3f3] text-[#555] px-3 py-2 text-xs border-r border-[#cdcdcd] flex items-center hover:bg-[#d4d4d4] cursor-pointer">
              All <ChevronRight className="w-3 h-3 ml-1 rotate-90" />
            </div>
            <input type="text" className="flex-1 px-3 py-2 text-black outline-none placeholder-gray-500" placeholder="Search Amazon" />
            <div className="bg-[#FEBD69] px-4 py-2 flex items-center justify-center cursor-pointer hover:bg-[#f3a847] transition-colors">
              <Search className="w-5 h-5 text-[#333]" />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <div className="text-sm hover:border-white border border-transparent p-1 px-2 cursor-pointer">
              <div className="text-white font-bold flex items-center">{regionInfo.code} <ChevronRight className="w-3 h-3 ml-1 rotate-90 text-gray-400" /></div>
            </div>
            <div className="text-sm leading-tight hover:border-white border border-transparent p-1 px-2 cursor-pointer">
              <div className="text-white text-xs">Hello, sign in</div>
              <div className="font-bold flex items-center">Account & Lists <ChevronRight className="w-3 h-3 ml-1 rotate-90 text-gray-400" /></div>
            </div>
            <div className="text-sm leading-tight hover:border-white border border-transparent p-1 px-2 cursor-pointer">
              <div className="text-white text-xs">Returns</div>
              <div className="font-bold">& Orders</div>
            </div>
            <div className="flex items-end font-bold text-sm hover:border-white border border-transparent p-1 px-2 cursor-pointer">
              <div className="relative">
                <ShoppingCart className="w-8 h-8 mr-1 text-white" />
                <span className="absolute top-0 right-3 text-[#F90] font-bold text-base leading-none">0</span>
              </div>
              <span className="mb-1">Cart</span>
            </div>
          </div>
        </div>

        <div className="bg-[#232F3E] text-white px-4 py-1 text-sm flex items-center space-x-4">
          <div className="flex items-center hover:border-white border border-transparent p-1 cursor-pointer font-bold">
            <Menu className="w-5 h-5 mr-1" /> All
          </div>
          <div className="hover:border-white border border-transparent p-1 cursor-pointer">Today's Deals</div>
          <div className="hover:border-white border border-transparent p-1 cursor-pointer">Customer Service</div>
          <div className="hover:border-white border border-transparent p-1 cursor-pointer">Registry</div>
          <div className="hover:border-white border border-transparent p-1 cursor-pointer">Gift Cards</div>
          <div className="hover:border-white border border-transparent p-1 cursor-pointer">Sell</div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1500px] mx-auto w-full px-4 py-4 grid grid-cols-1 lg:grid-cols-12 gap-6 relative">

        {/* Dynamic Breadcrumbs */}
        <nav className="lg:col-span-12 text-sm text-[#565959] flex items-center space-x-1 mb-[-1rem]" role="navigation" aria-label="Breadcrumb">
          {data.breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && <ChevronRight className="w-3 h-3" />}
              <a href={crumb.href} className="hover:underline hover:text-[#C45500]">{crumb.label}</a>
            </React.Fragment>
          ))}
        </nav>

        {/* Left Column: Images */}
        <div className="lg:col-span-5 flex sticky top-0 h-fit pt-4">
          {/* Thumbnails */}
          <div className="flex flex-col space-y-2 mr-3 w-[40px] shrink-0">
            {data.thumbnails.map((thumb, idx) => (
              <div
                key={idx}
                onMouseEnter={() => setActiveMediaIndex(idx)}
                className={`w-10 h-10 rounded cursor-pointer overflow-hidden flex items-center justify-center p-0.5 bg-white
                  ${idx === activeMediaIndex ? 'border-2 border-[#007185] shadow-[0_0_5px_rgba(0,113,133,0.5)]' : 'border border-[#a6a6a6] hover:border-[#007185]'}`}
              >
                <img src={thumb} alt={`Product view ${idx + 1}`} className="max-w-full max-h-full object-contain" />
              </div>
            ))}
            {data.videoUrl && (
              <div
                onMouseEnter={() => setActiveMediaIndex(data.thumbnails.length)}
                className={`relative w-10 h-10 rounded cursor-pointer overflow-hidden flex items-center justify-center p-0.5 bg-black
                  ${activeMediaIndex === data.thumbnails.length ? 'border-2 border-[#007185] shadow-[0_0_5px_rgba(0,113,133,0.5)]' : 'border border-[#a6a6a6] hover:border-[#007185]'}`}
              >
                <video src={data.videoUrl} className="max-w-full max-h-full object-cover opacity-60" />
                <Play className="absolute w-5 h-5 text-white drop-shadow-md" />
              </div>
            )}
          </div>

          {/* Main Media Display */}
          {isVideoActive ? (
            <div className="flex-1 flex justify-center items-start">
              <video
                src={data.videoUrl}
                controls
                autoPlay
                className="max-w-full max-h-[600px] object-contain rounded-md shadow-sm bg-black"
              />
            </div>
          ) : (
            <ImageZoom
              src={data.thumbnails[activeMediaIndex] || ''}
              alt={data.title}
            />
          )}
        </div>

        {/* Middle Column: Details */}
        <div className="lg:col-span-4 flex flex-col pt-4">
          {/* Title */}
          <h1 className="text-[24px] leading-[32px] font-medium text-[#0F1111] mb-1">
            {data.title || 'Product Title'}
          </h1>
          <a href="#" className="text-[#007185] text-sm hover:underline hover:text-[#C45500] mb-1 block">
            Visit the {data.brand || 'Brand'} Store
          </a>

          {/* Ratings */}
          <div className="flex items-center space-x-4 mb-2 pb-2">
            <div className="flex items-center space-x-1 cursor-pointer group">
               <StarRating rating={data.rating} />
               <span className="text-[#007185] text-sm group-hover:underline group-hover:text-[#C45500] flex items-center">
                 {data.rating.toFixed(1)} <ChevronRight className="w-3 h-3 ml-0.5 rotate-90 text-[#565959]" />
               </span>
            </div>
            <a href="#" className="text-[#007185] text-sm hover:underline hover:text-[#C45500]">
              {data.reviewCount.toLocaleString()} ratings
            </a>
          </div>

          <div className="w-full h-[1px] bg-[#e7e7e7] mb-3"></div>

          {/* Price Box */}
          <div className="mb-3">
             <div className="flex items-start mb-1 text-[#B12704] font-medium">
               <span className="text-sm mt-1">{regionInfo.symbol}</span>
               <span className="text-[32px] leading-[1.2]">{wholePrice}</span>
               {!isJP && <span className="text-sm mt-1">{decimalPrice}</span>}
             </div>
             {data.originalPrice && (
              <div className="text-sm text-[#565959] flex items-center">
                Typical price: <span className="line-through ml-1">{regionInfo.symbol}{data.originalPrice}</span>
              </div>
            )}
            <div className="text-sm text-[#565959] mt-2">
              <a href="#" className="text-[#007185] hover:underline hover:text-[#C45500]">FREE Returns</a>
            </div>
          </div>

          {/* Variations */}
          {data.variations.length > 0 && (
            <div className="mb-4 space-y-3">
              {data.variations.map((v, i) => (
                <div key={i}>
                  <div className="text-sm mb-1 text-[#0F1111]">
                    <span className="text-[#565959]">{v.name}: </span>
                    <span className="font-bold">{v.value}</span>
                  </div>
                  <div className="flex space-x-2">
                     <div className="border-[2px] border-[#e77600] rounded-sm p-[1px] cursor-pointer shadow-[0_0_3px_rgba(231,118,0,0.5)]">
                        <div className="px-3 py-1 bg-white border border-[#cccccc] text-sm font-medium">{v.value}</div>
                     </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* About this item */}
          <div className="mt-2">
            <h2 className="font-bold text-base mb-2">About this item</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#0F1111]">
              {data.bullets.map((bullet, idx) => (
                <li key={idx} className={!bullet ? 'hidden' : 'pl-1'}>{bullet}</li>
              ))}
            </ul>
          </div>

          <div className="mt-4">
             <a href="#" className="text-[#007185] text-sm hover:underline hover:text-[#C45500] flex items-center font-medium">
                <ShieldCheck className="w-4 h-4 mr-1 text-gray-500" /> Report an issue with this product
             </a>
          </div>
        </div>

        {/* Right Column: Buy Box */}
        <div className="lg:col-span-3 pt-4">
          <div className="border border-[#D5D9D9] rounded-lg p-4 bg-white sticky top-4">
            <div className="flex items-start mb-2 font-medium">
              <span className="text-sm mt-1">{regionInfo.symbol}</span>
              <span className="text-[28px] leading-[1.2]">{wholePrice}</span>
              {!isJP && <span className="text-sm mt-1">{decimalPrice}</span>}
            </div>
            <div className="text-sm text-[#565959] mb-3">
              <a href="#" className="text-[#007185] hover:underline hover:text-[#C45500]">FREE Returns</a>
            </div>

            <div className="text-sm mb-3 leading-tight">
              <span className="text-[#007185] hover:underline hover:text-[#C45500] cursor-pointer">FREE delivery</span>
              <span className="font-bold"> available</span>
              {' '}on orders shipped by Amazon over {regionInfo.symbol}35
            </div>

            <div className="flex items-center text-sm text-[#007185] mb-4 hover:underline cursor-pointer">
              <MapPin className="w-4 h-4 mr-1 text-[#565959]" /> Deliver to {regionInfo.loc}
            </div>

            <div className="text-[#007600] text-lg font-medium mb-3">
              In Stock
            </div>

            <div className="mb-4">
              <select className="bg-[#F0F2F2] border border-[#D5D9D9] hover:bg-[#e3e6e6] rounded-md py-1 px-2 text-sm shadow-[0_2px_5px_rgba(15,17,17,0.15)] outline-none focus:ring-2 focus:ring-[#007185] w-[80px]">
                <option>Qty: 1</option>
                <option>Qty: 2</option>
                <option>Qty: 3</option>
              </select>
            </div>

            <button className="w-full bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] text-sm py-2 rounded-full shadow-[0_2px_5px_rgba(213,217,217,0.5)] mb-2 transition-colors flex justify-center items-center">
              Add to Cart
            </button>
            <button className="w-full bg-[#FFA41C] hover:bg-[#FA8900] border border-[#FF8F00] text-sm py-2 rounded-full shadow-[0_2px_5px_rgba(213,217,217,0.5)] mb-4 transition-colors flex justify-center items-center">
              Buy Now
            </button>

            <div className="flex items-center text-[#565959] text-sm mb-3 cursor-pointer hover:text-[#007185] hover:underline">
               <Lock className="w-4 h-4 mr-2" /> Secure transaction
            </div>

            <div className="text-xs text-[#565959] grid grid-cols-[80px_1fr] gap-y-1 gap-x-2 mb-4">
              <span>Ships from</span> <span className="text-[#0F1111]">{regionInfo.domain}</span>
              <span>Sold by</span> <span className="text-[#0F1111]">{regionInfo.domain}</span>
              <span>Returns</span> <span className="text-[#007185] hover:underline hover:text-[#C45500] cursor-pointer">Eligible for Return</span>
              <span>Payment</span> <span className="text-[#007185] hover:underline hover:text-[#C45500] cursor-pointer">Secure transaction</span>
            </div>

            <div className="w-full h-[1px] bg-[#e7e7e7] mb-3"></div>
            <button className="w-full bg-white hover:bg-gray-50 border border-[#D5D9D9] text-sm py-1.5 rounded shadow-sm text-[#0F1111] transition-colors mb-2">
              Add to List
            </button>
          </div>
        </div>
      </main>

      {/* Product Specifications */}
      {data.specifications && data.specifications.length > 0 && (
        <div className="w-full bg-white border-t border-[#e7e7e7] pt-8 pb-4">
          <div className="max-w-[1000px] mx-auto px-4">
            <h2 className="text-[#CC6600] text-xl font-bold mb-4 font-amazon">Product information</h2>
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1">
                <table className="w-full text-sm border-collapse border border-[#e7e7e7]">
                  <tbody>
                    {data.specifications.map((spec, idx) => (
                      <tr key={idx} className="border-b border-[#e7e7e7]">
                        <td className="w-1/2 py-2 px-3 bg-[#f3f3f3] text-[#0F1111] font-bold border-r border-[#e7e7e7] break-words">{spec.name}</td>
                        <td className="w-1/2 py-2 px-3 text-[#0F1111] break-words">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex-1 hidden md:block"></div>
            </div>
          </div>
        </div>
      )}

      {/* Product Description */}
      <div className="w-full bg-white border-t border-[#e7e7e7] pt-8 pb-8">
        <div className="max-w-[1000px] mx-auto px-4">
          <h2 className="text-[#CC6600] text-xl font-bold mb-4 font-amazon">Product Description</h2>

          <div className="bg-[#fcfcfc] border border-[#e7e7e7] rounded-xl shadow-sm overflow-hidden mt-4">
            <div className="p-6 md:p-10">
              <h3 className="text-2xl font-bold text-[#0F1111] mb-6">
                Discover the <span className="text-[#CC6600]">{data.brand || 'Premium'}</span> Difference
              </h3>
              <div
                className="text-sm md:text-base text-[#333] leading-relaxed font-amazon whitespace-pre-wrap"
                dangerouslySetInnerHTML={{ __html: sanitizeHtml(data.description) }}
              />
            </div>

            <div className="bg-gradient-to-r from-[#f3f3f3] to-white border-t border-[#e7e7e7] p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex flex-col items-center md:items-start text-center md:text-left">
                <span className="text-xl font-bold text-[#0F1111] mb-1">Ready to upgrade your experience?</span>
                <span className="text-base text-[#565959]">Join thousands of satisfied customers and get yours today.</span>
              </div>
              <button className="bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] text-[#0F1111] text-base py-3 px-8 rounded-full shadow-[0_2px_5px_rgba(213,217,217,0.5)] transition-transform hover:scale-105 font-bold flex items-center shrink-0">
                <ShoppingCart className="w-5 h-5 mr-2" /> Add to Cart Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* A+ Content */}
      {data.aPlusContent.length > 0 && (
        <div className="w-full bg-white border-t border-[#e7e7e7] pt-8 pb-16">
          <div className="max-w-[1000px] mx-auto px-4">
            <h2 className="text-[#CC6600] text-xl font-bold mb-6 font-amazon">From the manufacturer</h2>

            <div className="flex flex-col space-y-12">
              {data.aPlusContent.map((block) => {
                if (block.type === 'hero') {
                  return (
                    <div key={block.id} className="text-center">
                      <img src={block.imageUrl} alt={block.headline} className="w-full max-w-[970px] mx-auto mb-6" />
                      <h3 className="text-2xl font-bold mb-3">{block.headline}</h3>
                      <p className="text-base text-[#0F1111] max-w-[800px] mx-auto">{block.body}</p>
                    </div>
                  );
                }
                if (block.type === 'imageLeft') {
                  return (
                    <div key={block.id} className="flex flex-col md:flex-row items-center gap-8 max-w-[800px] mx-auto">
                      <div className="md:w-1/2">
                        <img src={block.imageUrl} alt={block.headline} className="w-full max-w-[300px] mx-auto" />
                      </div>
                      <div className="md:w-1/2">
                        <h4 className="text-xl font-bold mb-2">{block.headline}</h4>
                        <p className="text-base text-[#0F1111]">{block.body}</p>
                      </div>
                    </div>
                  );
                }
                if (block.type === 'imageRight') {
                  return (
                    <div key={block.id} className="flex flex-col md:flex-row-reverse items-center gap-8 max-w-[800px] mx-auto">
                      <div className="md:w-1/2">
                        <img src={block.imageUrl} alt={block.headline} className="w-full max-w-[300px] mx-auto" />
                      </div>
                      <div className="md:w-1/2">
                        <h4 className="text-xl font-bold mb-2">{block.headline}</h4>
                        <p className="text-base text-[#0F1111]">{block.body}</p>
                      </div>
                    </div>
                  );
                }
                if (block.type === 'multiImage') {
                  return (
                    <div key={block.id} className="mt-8">
                      <h3 className="text-2xl font-bold mb-6 text-center">{block.headline}</h3>
                      {block.body && <p className="text-base text-[#0F1111] max-w-[800px] mx-auto text-center mb-8">{block.body}</p>}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[970px] mx-auto">
                        {block.images?.map((img, i) => (
                          <div key={i} className="text-center">
                            <img src={img.imageUrl} alt={img.caption} className="w-full max-w-[300px] mx-auto mb-3" />
                            <h4 className="font-bold text-[15px] text-[#0F1111]">{img.caption}</h4>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }
                if (block.type === 'comparison') {
                  return (
                    <div key={block.id} className="mt-8">
                      <h3 className="text-2xl font-bold mb-6 text-center">{block.headline}</h3>
                      <div className="overflow-x-auto max-w-[970px] mx-auto">
                        <table className="w-full border-collapse text-sm text-center">
                          <thead>
                            <tr>
                              <th className="p-3 border-b border-[#e7e7e7] bg-[#f3f3f3] min-w-[150px]"></th>
                              {block.comparisonProducts?.map((p, i) => (
                                 <th key={i} className="p-3 border-b border-l border-[#e7e7e7] font-normal min-w-[140px]">
                                   <img src={p.imageUrl} className="w-[100px] h-[100px] object-contain mx-auto mb-2" alt={p.productName} />
                                   <div className="font-bold text-[#007185] hover:underline cursor-pointer">{p.productName}</div>
                                 </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {block.comparisonFeatures?.map((f, i) => (
                              <tr key={i} className="border-b border-[#e7e7e7] hover:bg-[#f9f9f9]">
                                <td className="p-3 text-left font-bold bg-[#f3f3f3] border-r border-[#e7e7e7]">{f}</td>
                                {block.comparisonProducts?.map((p, j) => {
                                   const val = p.values[i]?.trim() || '';
                                   const isCheck = val.toLowerCase() === 'yes' || val === '✓';
                                   return (
                                     <td key={j} className="p-3 border-l border-[#e7e7e7] text-[#0F1111]">
                                       {isCheck ? <Check className="w-5 h-5 mx-auto text-[#007185] stroke-2"/> : val}
                                     </td>
                                   );
                                })}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  );
                }
                return null;
              })}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <AmazonFooter />

      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #f1f1f1; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #c1c1c1; border-radius: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #a8a8a8; }
      `}} />
    </div>
  );
};

export default AmazonMockup;
