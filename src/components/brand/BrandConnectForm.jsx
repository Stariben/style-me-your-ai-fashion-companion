import { useState } from 'react';
import { PLATFORMS } from '@/components/brand/platforms';
import ShopConnectForm from '@/components/brand/ShopConnectForm';
import CsvImportForm from '@/components/brand/CsvImportForm';

export default function BrandConnectForm({ brand, onDone }) {
  const [platform, setPlatform] = useState(PLATFORMS[brand.platform] ? brand.platform : 'shopify');

  return (
    <div className="surface space-y-4 p-5 md:p-6">
      <div className="flex items-center justify-between">
        <p className="font-display text-[15px] font-semibold text-foreground">Votre catalogue</p>
        <span className={`rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
          brand.shop_connected ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300' : 'border-white/12 bg-white/[0.05] text-muted-foreground'
        }`}>
          {brand.shop_connected ? `${PLATFORMS[brand.platform]?.label} connecté` : 'Non connecté'}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {Object.entries(PLATFORMS).map(([value, { label }]) => (
          <button
            key={value}
            type="button"
            aria-pressed={platform === value}
            onClick={() => setPlatform(value)}
            className={`rounded-xl border px-3 py-2.5 text-[13px] font-semibold transition-colors ${
              platform === value ? 'border-primary bg-primary/20 text-foreground' : 'border-white/10 bg-white/[0.04] text-muted-foreground'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      {platform === 'csv'
        ? <CsvImportForm onDone={onDone} />
        : <ShopConnectForm key={platform} brand={brand} platform={platform} onDone={onDone} />}
    </div>
  );
}