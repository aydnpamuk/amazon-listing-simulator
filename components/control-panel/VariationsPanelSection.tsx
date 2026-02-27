import React from 'react';
import { ProductData } from '../../types';
import { Trash2, PlusCircle } from 'lucide-react';

interface VariationsPanelSectionProps {
  data: ProductData;
  onChange: (data: ProductData) => void;
}

const VariationsPanelSection: React.FC<VariationsPanelSectionProps> = ({ data, onChange }) => {
  const handleChange = (index: number, field: 'name' | 'value', val: string) => {
    const newVariations = [...data.variations];
    newVariations[index] = { ...newVariations[index], [field]: val };
    onChange({ ...data, variations: newVariations });
  };

  const addVariation = () => {
    onChange({ ...data, variations: [...data.variations, { name: 'New Option', value: 'Value' }] });
  };

  const removeVariation = (index: number) => {
    onChange({ ...data, variations: data.variations.filter((_, i) => i !== index) });
  };

  return (
    <div className="p-5 bg-slate-50/50 space-y-3">
      <div className="space-y-2">
        {data.variations.map((v, idx) => (
          <div key={idx} className="flex gap-2">
            <input
              type="text"
              value={v.name}
              onChange={(e) => handleChange(idx, 'name', e.target.value)}
              placeholder="Örn: Renk"
              className="w-1/3 text-[12px] p-2 bg-white border border-slate-200 rounded-lg outline-none focus:border-indigo-400"
            />
            <input
              type="text"
              value={v.value}
              onChange={(e) => handleChange(idx, 'value', e.target.value)}
              placeholder="Örn: Siyah"
              className="flex-1 text-[12px] p-2 bg-white border border-slate-200 rounded-lg outline-none focus:border-indigo-400"
            />
            <button onClick={() => removeVariation(idx)} className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={addVariation}
        className="flex items-center text-[12px] font-bold text-indigo-600 hover:text-indigo-700"
      >
        <PlusCircle className="w-4 h-4 mr-1" /> Yeni Varyasyon Ekle
      </button>
    </div>
  );
};

export default VariationsPanelSection;
