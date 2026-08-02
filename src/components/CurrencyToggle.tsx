import React from 'react';

interface CurrencyToggleProps {
  currency: 'NGN' | 'USD';
  onToggle: (currency: 'NGN' | 'USD') => void;
}

export const CurrencyToggle: React.FC<CurrencyToggleProps> = ({ currency, onToggle }) => {
  return (
    <div className="inline-flex items-center bg-[#221C18]/10 p-1 rounded-full border border-[#E66A1F]/30 text-xs font-semibold">
      <button
        onClick={() => onToggle('NGN')}
        className={`px-3 py-1 rounded-full transition-all ${
          currency === 'NGN'
            ? 'bg-[#D0291C] text-white shadow-sm'
            : 'text-[#221C18] hover:text-[#D0291C]'
        }`}
      >
        ₦ NGN
      </button>
      <button
        onClick={() => onToggle('USD')}
        className={`px-3 py-1 rounded-full transition-all ${
          currency === 'USD'
            ? 'bg-[#D0291C] text-white shadow-sm'
            : 'text-[#221C18] hover:text-[#D0291C]'
        }`}
      >
        $ USD
      </button>
    </div>
  );
};

export const formatPrice = (priceNgn: number, currency: 'NGN' | 'USD'): string => {
  if (currency === 'USD') {
    // Approx exchange rate: 1500 NGN = 1 USD
    const usd = priceNgn / 1500;
    return `$${usd.toFixed(2)}`;
  }
  return `₦${priceNgn.toLocaleString('en-NG')}`;
};
