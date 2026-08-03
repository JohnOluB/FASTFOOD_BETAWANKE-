import React, { useState } from 'react';
import { Flame, Star, Plus, Minus, Check, ShoppingBag, ArrowRight } from 'lucide-react';
import { MenuItem } from '../types';
import { formatPrice } from './CurrencyToggle';

interface MenuCardProps {
  item: MenuItem;
  currency: 'NGN' | 'USD';
  onAddToCart: (item: MenuItem, quantity: number, selectedSwallow?: string) => void;
  onGoToOrder?: () => void;
}

  const MenuCardComponent: React.FC<MenuCardProps> = ({ item, currency, onAddToCart, onGoToOrder }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedSwallow, setSelectedSwallow] = useState<string | undefined>(
    item.swallowOptions && item.swallowOptions.length > 0 ? item.swallowOptions[0] : undefined
  );
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(item, quantity, selectedSwallow);
    setAdded(true);
    setTimeout(() => setAdded(false), 3000);
  };

  const handleButtonClick = () => {
    if (added && onGoToOrder) {
      onGoToOrder();
    } else {
      handleAdd();
    }
  };

  return (
    <div className="bg-[#1a1512] rounded-2xl overflow-hidden border border-white/10 shadow-xl hover:shadow-2xl hover:border-[#E66A1F]/50 transition-all flex flex-col justify-between group">
      <div>
        {/* Dish Image Container */}
        <div className="relative h-48 w-full overflow-hidden bg-black">
          <img
            src={item.image}
            alt={item.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1512] via-transparent to-transparent" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
            {item.popular && (
              <span className="bg-[#F3A723] text-[#221C18] text-[10px] font-black px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-md uppercase tracking-wider">
                <Star className="w-3 h-3 fill-current" />
                Popular
              </span>
            )}
            {item.spicy && (
              <span className="bg-[#D0291C] text-white text-[10px] font-black px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-md uppercase tracking-wider">
                <Flame className="w-3 h-3 fill-current text-[#F3A723]" />
                Spicy
              </span>
            )}
          </div>

          {/* Order Page Shortcut Badge Top Right */}
          {onGoToOrder && (
            <div className="absolute top-3 right-3 z-10">
              <button
                onClick={onGoToOrder}
                className="bg-[#221C18]/90 hover:bg-[#D0291C] text-[#F3A723] hover:text-white text-[10px] font-bold px-2.5 py-1 rounded-full backdrop-blur-sm border border-white/20 flex items-center gap-1 transition-all shadow-md active:scale-95"
                title="Go to Order Page"
              >
                <ShoppingBag className="w-3 h-3 text-[#F3A723]" />
                <span>Order Page</span>
              </button>
            </div>
          )}

          {/* Category Tag */}
          <div className="absolute bottom-3 left-3 z-10">
            <span className="bg-[#221C18]/90 text-[#F3A723] text-[11px] font-semibold px-2.5 py-0.5 rounded-md backdrop-blur-sm border border-white/10">
              {item.category}
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-5 space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-extrabold text-white text-base leading-snug group-hover:text-[#F3A723] transition-colors uppercase tracking-tight">
              {item.name}
            </h3>
            <div className="text-right whitespace-nowrap">
              <span className="font-bold text-lg text-[#F3A723] font-serif italic">
                {formatPrice(item.priceNgn, currency)}
              </span>
              {item.unitInfo && (
                <span className="text-[11px] text-gray-400 font-medium block">
                  {item.unitInfo}
                </span>
              )}
            </div>
          </div>

          <p className="text-xs text-gray-300 line-clamp-2 leading-relaxed">
            {item.description}
          </p>

          {/* Swallow Choice Selector if applicable */}
          {item.swallowOptions && item.swallowOptions.length > 0 && (
            <div className="pt-1">
              <label className="text-[11px] font-bold text-gray-300 block mb-1">
                Choice of Swallow:
              </label>
              <select
                value={selectedSwallow}
                onChange={(e) => setSelectedSwallow(e.target.value)}
                className="w-full text-xs bg-[#221C18] text-white border border-white/10 rounded-lg p-2 font-medium focus:outline-none focus:ring-2 focus:ring-[#E66A1F]"
              >
                {item.swallowOptions.map((swallow) => (
                  <option key={swallow} value={swallow} className="bg-[#221C18] text-white">
                    {swallow}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Added to cart quick feedback banner with Order link */}
          {added && (
            <div className="bg-[#2E7D32]/25 border border-[#2E7D32]/60 p-2 rounded-xl flex items-center justify-between text-[11px] font-bold text-white">
              <span className="flex items-center gap-1 text-green-400">
                <Check className="w-3.5 h-3.5" /> Added to cart
              </span>
              {onGoToOrder && (
                <button
                  onClick={onGoToOrder}
                  className="text-[#F3A723] hover:text-white underline font-black flex items-center gap-0.5"
                >
                  <span>Checkout →</span>
                </button>
              )}
            </div>
          )}

          {/* Ingredients list pills */}
          {item.ingredients && item.ingredients.length > 0 && (
            <div className="flex flex-wrap gap-1 pt-1">
              {item.ingredients.slice(0, 3).map((ing, idx) => (
                <span
                  key={idx}
                  className="bg-white/5 text-gray-300 text-[10px] px-2 py-0.5 rounded font-medium border border-white/5"
                >
                  {ing}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer Controls & Add Button */}
      <div className="p-4 sm:p-5 pt-0 border-t border-white/10 mt-2 flex items-center justify-between gap-3">
        {/* Quantity Controls */}
        <div className="flex items-center bg-[#221C18] rounded-lg p-1 border border-white/10">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-7 h-7 flex items-center justify-center rounded-md bg-white/10 text-white hover:bg-white/20 font-bold active:scale-95 transition-colors"
            aria-label="Decrease quantity"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="w-8 text-center text-xs font-bold text-white">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="w-7 h-7 flex items-center justify-center rounded-md bg-white/10 text-white hover:bg-white/20 font-bold active:scale-95 transition-colors"
            aria-label="Increase quantity"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Add to Order Button */}
        <button
          onClick={handleButtonClick}
          className={`flex-1 py-2.5 px-3 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md transition-all transform active:scale-95 min-h-[44px] ${
            added
              ? 'bg-[#2E7D32] text-white hover:bg-[#256629]'
              : 'bg-[#D0291C] hover:bg-[#b02217] text-white'
          }`}
        >
          {added ? (
            <>
              <Check className="w-4 h-4" />
              <span>{onGoToOrder ? 'Added! View Order →' : 'Added!'}</span>
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" />
              <span>Add to Order</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export const MenuCard = React.memo(MenuCardComponent);