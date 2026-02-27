import React from 'react';
import { ProductData } from '../../types';

interface SearchTermsSectionProps {
  data: ProductData;
  onChange: (data: ProductData) => void;
}

const MAX_CHARS = 250;

const SearchTermsSection: React.FC<SearchTermsSectionProps> = ({ data, onChange }) => {
  const charCount = (data.searchTerms || '').length;
  const isOver = charCount > MAX_CHARS;

  return (
    <div className="p-5 bg-slate-50/50 space-y-3">
      <div>
        <label className="block text-[11px] font-bold text-slate-600 mb-1.5 flex justify-between">
          <span>Backend Arama Terimleri</span>
          <span className={`${isOver ? 'text-rose-500' : 'text-slate-400'}`}>{charCount}/{MAX_CHARS}</span>
        </label>
        <textarea
          value={data.searchTerms || ''}
          onChange={(e) => onChange({ ...data, searchTerms: e.target.value })}
          className={`w-full text-sm p-3 bg-white border rounded-xl outline-none focus:ring-2 h-28 resize-none ${isOver ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-50' : 'border-slate-200 focus:border-indigo-400 focus:ring-indigo-50'}`}
          placeholder="vegetable chopper food chopper onion chopper dicer slicer kitchen gadget..."
        />
        <p className="text-[10px] text-slate-400 mt-1">
          Bu terimler sayfada görünmez ama Amazon A10 indeksleme algoritmasına dahil edilir. Kelimeleri boşlukla ayırın, virgül kullanmayın.
        </p>
      </div>
    </div>
  );
};

export default SearchTermsSection;
