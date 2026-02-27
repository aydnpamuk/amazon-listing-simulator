import React, { useState } from 'react';
import { ProductData, AmazonRegion } from '../../types';
import { Download, FileText, Table, Copy, Check } from 'lucide-react';

interface ExportSectionProps {
  data: ProductData;
}

// Amazon Flat File column definitions for _POST_FLAT_FILE_LISTINGS_DATA_
const FLAT_FILE_COLUMNS = [
  'item_sku',
  'item_name',
  'brand_name',
  'external_product_id',
  'external_product_id_type',
  'feed_product_type',
  'item_type_keyword',
  'standard_price',
  'list_price',
  'currency',
  'quantity',
  'product_description',
  'bullet_point1',
  'bullet_point2',
  'bullet_point3',
  'bullet_point4',
  'bullet_point5',
  'generic_keyword',
  'main_image_url',
  'other_image_url1',
  'other_image_url2',
  'other_image_url3',
  'other_image_url4',
  'other_image_url5',
  'other_image_url6',
  'other_image_url7',
  'parentage_level',
  'parent_sku',
  'relationship_type',
  'variation_theme',
  'update_delete',
  'recommended_browse_nodes',
  'manufacturer',
] as const;

const FLAT_FILE_LABELS: Record<string, string> = {
  item_sku: 'SKU',
  item_name: 'Product Name',
  brand_name: 'Brand Name',
  external_product_id: 'Product ID',
  external_product_id_type: 'Product ID Type',
  feed_product_type: 'Product Type',
  item_type_keyword: 'Item Type',
  standard_price: 'Price',
  list_price: 'List Price',
  currency: 'Currency',
  quantity: 'Quantity',
  product_description: 'Description',
  bullet_point1: 'Bullet Point 1',
  bullet_point2: 'Bullet Point 2',
  bullet_point3: 'Bullet Point 3',
  bullet_point4: 'Bullet Point 4',
  bullet_point5: 'Bullet Point 5',
  generic_keyword: 'Search Terms',
  main_image_url: 'Main Image URL',
  other_image_url1: 'Other Image 1',
  other_image_url2: 'Other Image 2',
  other_image_url3: 'Other Image 3',
  other_image_url4: 'Other Image 4',
  other_image_url5: 'Other Image 5',
  other_image_url6: 'Other Image 6',
  other_image_url7: 'Other Image 7',
  parentage_level: 'Parentage',
  parent_sku: 'Parent SKU',
  relationship_type: 'Relationship Type',
  variation_theme: 'Variation Theme',
  update_delete: 'Update/Delete',
  recommended_browse_nodes: 'Browse Node',
  manufacturer: 'Manufacturer',
};

const CURRENCY_MAP: Record<AmazonRegion, string> = {
  US: 'USD', UK: 'GBP', DE: 'EUR', FR: 'EUR', IT: 'EUR', ES: 'EUR',
  JP: 'JPY', AU: 'AUD', TR: 'TRY',
};

const PRODUCT_ID_TYPE_MAP: Record<AmazonRegion, string> = {
  US: 'UPC', UK: 'EAN', DE: 'EAN', FR: 'EAN', IT: 'EAN', ES: 'EAN',
  JP: 'JAN', AU: 'EAN', TR: 'EAN',
};

function generateSKU(brand: string): string {
  const prefix = (brand || 'PROD').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  return `${prefix}-${Date.now().toString(36).toUpperCase().slice(-6)}`;
}

function buildFlatFileRow(data: ProductData): Record<string, string> {
  const region = data.region || 'US';
  const manufacturer = data.specifications?.find(s =>
    s.name.toLowerCase().includes('manufacturer') || s.name.toLowerCase().includes('üretici')
  )?.value || data.brand || '';

  const row: Record<string, string> = {
    item_sku: generateSKU(data.brand),
    item_name: data.title,
    brand_name: data.brand,
    external_product_id: '',
    external_product_id_type: PRODUCT_ID_TYPE_MAP[region],
    feed_product_type: '',
    item_type_keyword: '',
    standard_price: data.price,
    list_price: data.originalPrice || '',
    currency: CURRENCY_MAP[region],
    quantity: '',
    product_description: data.description.replace(/\n/g, ' ').replace(/\t/g, ' '),
    bullet_point1: data.bullets[0] || '',
    bullet_point2: data.bullets[1] || '',
    bullet_point3: data.bullets[2] || '',
    bullet_point4: data.bullets[3] || '',
    bullet_point5: data.bullets[4] || '',
    generic_keyword: (data.searchTerms || '').slice(0, 250),
    main_image_url: data.thumbnails[0] || '',
    other_image_url1: data.thumbnails[1] || '',
    other_image_url2: data.thumbnails[2] || '',
    other_image_url3: data.thumbnails[3] || '',
    other_image_url4: data.thumbnails[4] || '',
    other_image_url5: data.thumbnails[5] || '',
    other_image_url6: data.thumbnails[6] || '',
    other_image_url7: data.thumbnails[7] || '',
    parentage_level: '',
    parent_sku: '',
    relationship_type: '',
    variation_theme: data.variations.length > 0
      ? data.variations.map(v => v.name).join('')
      : '',
    update_delete: '',
    recommended_browse_nodes: '',
    manufacturer: manufacturer,
  };

  // Add spec-based columns dynamically
  for (const spec of (data.specifications || [])) {
    const key = spec.name.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '');
    if (key && !row[key]) {
      row[key] = spec.value;
    }
  }

  return row;
}

const ExportSection: React.FC<ExportSectionProps> = ({ data }) => {
  const [copied, setCopied] = useState(false);

  const downloadFlatFile = () => {
    const row = buildFlatFileRow(data);
    const headers = FLAT_FILE_COLUMNS as readonly string[];

    // Row 1: TemplateType metadata
    const metaRow = `TemplateType=Listing\tVersion=2024.1`;
    // Row 2: Attribute names (column headers)
    const headerRow = headers.join('\t');
    // Row 3: Friendly labels
    const labelRow = headers.map(h => FLAT_FILE_LABELS[h] || h).join('\t');
    // Row 4: Data
    const dataRow = headers.map(h => row[h] || '').join('\t');

    const content = [metaRow, headerRow, labelRow, dataRow].join('\n');
    const blob = new Blob([content], { type: 'text/tab-separated-values;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `amazon-flat-file-${data.brand || 'product'}-${data.region || 'US'}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadJSON = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `amazon-listing-${data.brand || 'product'}-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyFlatFileToClipboard = () => {
    const row = buildFlatFileRow(data);
    const headers = FLAT_FILE_COLUMNS as readonly string[];
    const headerRow = headers.join('\t');
    const dataRow = headers.map(h => row[h] || '').join('\t');
    const content = [headerRow, dataRow].join('\n');

    navigator.clipboard.writeText(content).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const filledCount = (() => {
    const row = buildFlatFileRow(data);
    return FLAT_FILE_COLUMNS.filter(c => (row[c] || '').trim().length > 0).length;
  })();

  return (
    <div className="p-5 bg-slate-50/50 space-y-3">
      {/* Stats */}
      <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold text-slate-600">Flat File Doluluk</span>
          <span className="text-[11px] font-bold text-indigo-600">{filledCount}/{FLAT_FILE_COLUMNS.length} alan</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2">
          <div
            className="bg-indigo-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${(filledCount / FLAT_FILE_COLUMNS.length) * 100}%` }}
          />
        </div>
        <p className="text-[10px] text-slate-400 mt-2">
          Feed tipi: _POST_FLAT_FILE_LISTINGS_DATA_ | Marketplace: {data.region || 'US'} | Para birimi: {CURRENCY_MAP[data.region || 'US']} | ID tipi: {PRODUCT_ID_TYPE_MAP[data.region || 'US']}
        </p>
      </div>

      {/* Amazon Flat File Download */}
      <button
        onClick={downloadFlatFile}
        className="w-full flex items-center justify-center py-3 bg-[#FF9900] hover:bg-[#e88a00] text-white rounded-xl text-sm font-bold transition-colors shadow-sm"
      >
        <Table className="w-4 h-4 mr-2" /> Amazon Flat File (.txt) İndir
      </button>

      {/* Copy to Clipboard */}
      <button
        onClick={copyFlatFileToClipboard}
        className="w-full flex items-center justify-center py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 hover:border-indigo-400 transition-colors shadow-sm"
      >
        {copied ? <Check className="w-4 h-4 mr-2 text-emerald-500" /> : <Copy className="w-4 h-4 mr-2 text-indigo-600" />}
        {copied ? 'Kopyalandı!' : 'Flat File Panoya Kopyala'}
      </button>

      {/* JSON Download */}
      <button
        onClick={downloadJSON}
        className="w-full flex items-center justify-center py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 hover:border-indigo-400 transition-colors shadow-sm"
      >
        <Download className="w-4 h-4 mr-2 text-indigo-600" /> JSON Olarak İndir
      </button>

      {/* Info */}
      <div className="bg-amber-50 border border-amber-100 rounded-xl p-3">
        <p className="text-[10px] text-amber-700 leading-relaxed">
          <strong>Flat File Formatı:</strong> Tab-separated (.txt) dosya, Amazon Seller Central'a yüklenebilir formatta. Satır 1: metadata, Satır 2: attribute adları, Satır 3: etiketler, Satır 4: veri. Boş alanlar (external_product_id, feed_product_type, item_type_keyword vb.) Seller Central'da doldurulmalıdır.
        </p>
      </div>

      <div className="bg-slate-100 border border-slate-200 rounded-xl p-3">
        <p className="text-[10px] text-slate-500 leading-relaxed">
          <strong>Desteklenen Feed Tipleri:</strong> _POST_FLAT_FILE_LISTINGS_DATA_ (all-in-one), _POST_PRODUCT_DATA_ (catalog), _POST_PRODUCT_IMAGE_DATA_ (images), _POST_PRODUCT_PRICING_DATA_ (price).
        </p>
      </div>
    </div>
  );
};

export default ExportSection;
