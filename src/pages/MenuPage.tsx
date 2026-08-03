import React, { useState, useMemo } from 'react';
import { Search, Flame, Star, Plus, Utensils, X, Check } from 'lucide-react';
import { MenuItem, MenuCategory } from '../types';
import { MenuCard } from '../components/MenuCard';
import { CurrencyToggle } from '../components/CurrencyToggle';

interface MenuPageProps {
  menuItems: MenuItem[];
  currency: 'NGN' | 'USD';
  setCurrency: (c: 'NGN' | 'USD') => void;
  onAddToCart: (item: MenuItem, quantity: number, selectedSwallow?: string) => void;
  onAddCustomMenuItem: (item: MenuItem) => void;
  onGoToOrder?: () => void;
}

export const MenuPage: React.FC<MenuPageProps> = ({
  menuItems,
  currency,
  setCurrency,
  onAddToCart,
  onAddCustomMenuItem,
  onGoToOrder,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [filterPopular, setFilterPopular] = useState(false);
  const [filterSpicy, setFilterSpicy] = useState(false);

  // Custom Item Modal State
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customCategory, setCustomCategory] = useState<MenuCategory>('Swallows & Soups');
  const [customPrice, setCustomPrice] = useState<number>(2000);
  const [customDesc, setCustomDesc] = useState('');
  const [customSpicy, setCustomSpicy] = useState(false);
  const [customPopular, setCustomPopular] = useState(false);

  const categories: string[] = [
    'All',
    'Swallows & Soups',
    'Rice Specialties',
    'Grills, Asun & Meat',
    'Sides & Small Chops',
    'Refreshing Beverages',
    'Value Combos & Boxes',
  ];

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.ingredients && item.ingredients.some((ing) => ing.toLowerCase().includes(searchTerm.toLowerCase())));

    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesPopular = !filterPopular || item.popular;
    const matchesSpicy = !filterSpicy || item.spicy;

    return matchesSearch && matchesCategory && matchesPopular && matchesSpicy;
  });
}, [menuItems, searchTerm, selectedCategory, filterPopular, filterSpicy])

  const handleCreateCustomItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;

    const newItem: MenuItem = {
      id: `custom-${Date.now()}`,
      name: customName,
      category: customCategory,
      priceNgn: customPrice,
      description: customDesc || 'Custom Osogbo Bukka creation prepared fresh to order.',
      spicy: customSpicy,
      popular: customPopular,
      image: 'https://picsum.photos/seed/betawankefood/600/400',
    };

    onAddCustomMenuItem(newItem);
    setShowCustomModal(false);
    setCustomName('');
    setCustomDesc('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-[#221C18] text-white p-6 sm:p-10 rounded-3xl border border-[#E66A1F]/30 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="bg-[#D0291C] text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
            Fastfood Betawanke Menu Taxonomy
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
            Authentic Osogbo Delicacies
          </h1>
          <p className="text-gray-300 text-xs sm:text-sm">
            Select your favorite swallows, firewood jollof, peppered meats, and value combo boxes. Every meal is cooked fresh in our Bukka kitchen!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <CurrencyToggle currency={currency} onToggle={setCurrency} />

          <button
            onClick={() => setShowCustomModal(true)}
            className="bg-[#E66A1F] hover:bg-[#c95712] text-white px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-md transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Add Custom Dish (Test)</span>
          </button>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="bg-[#1a1512] p-4 sm:p-6 rounded-2xl border border-white/10 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          {/* Search Input */}
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search dishes or ingredients (e.g. Amala, Ogunfe, Jollof, Zobo)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-white/10 bg-[#221C18] text-white placeholder-gray-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#D0291C]"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Tag Filter Pills */}
          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            <button
              onClick={() => setFilterPopular(!filterPopular)}
              className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
                filterPopular
                  ? 'bg-[#F3A723] text-[#221C18] shadow'
                  : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/5'
              }`}
            >
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>⭐ Popular</span>
            </button>

            <button
              onClick={() => setFilterSpicy(!filterSpicy)}
              className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
                filterSpicy
                  ? 'bg-[#D0291C] text-white shadow'
                  : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/5'
              }`}
            >
              <Flame className="w-3.5 h-3.5 fill-current text-[#F3A723]" />
              <span>🌶️ Spicy</span>
            </button>
          </div>
        </div>

        {/* Category Tabs Scroll */}
        <div className="flex items-center gap-2 overflow-x-auto pt-2 pb-1 no-scrollbar">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#D0291C] text-white shadow-md border border-[#F3A723]/30'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/5'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Menu Grid */}
      {filteredItems.length === 0 ? (
        <div className="bg-[#1a1512] p-12 text-center rounded-2xl border border-white/10 shadow-xl space-y-3">
          <Utensils className="w-10 h-10 text-gray-500 mx-auto" />
          <h3 className="text-lg font-bold text-white">No dishes match your search</h3>
          <p className="text-xs text-gray-400">
            Try adjusting your search terms or clearing category filters.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('All');
              setFilterPopular(false);
              setFilterSpicy(false);
            }}
            className="mt-2 px-4 py-2 bg-[#D0291C] text-white text-xs font-bold rounded-xl"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <MenuCard
              key={item.id}
              item={item}
              currency={currency}
              onAddToCart={onAddToCart}
              onGoToOrder={onGoToOrder}
            />
          ))}
        </div>
      )}

      {/* Custom Item Modal */}
      {showCustomModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#221C18] border border-[#E66A1F] rounded-2xl p-6 max-w-md w-full space-y-4 shadow-2xl relative text-white">
            <button
              onClick={() => setShowCustomModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-extrabold text-lg text-white flex items-center gap-2">
              <Utensils className="w-5 h-5 text-[#F3A723]" />
              <span>Add Custom Dish (Test Mode)</span>
            </h3>

            <form onSubmit={handleCreateCustomItem} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-gray-300 block mb-1">Dish Name:</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Special Fried Fish & Pepper Sauce"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full p-2.5 bg-[#1a1512] border border-white/10 rounded-lg text-white focus:ring-2 focus:ring-[#D0291C]"
                />
              </div>

              <div>
                <label className="font-bold text-gray-300 block mb-1">Category:</label>
                <select
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value as MenuCategory)}
                  className="w-full p-2.5 bg-[#1a1512] border border-white/10 rounded-lg text-white focus:ring-2 focus:ring-[#D0291C]"
                >
                  {categories.filter((c) => c !== 'All').map((c) => (
                    <option key={c} value={c} className="bg-[#221C18] text-white">
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-bold text-gray-300 block mb-1">Price in NGN (₦):</label>
                <input
                  type="number"
                  required
                  min={100}
                  value={customPrice}
                  onChange={(e) => setCustomPrice(Number(e.target.value))}
                  className="w-full p-2.5 bg-[#1a1512] border border-white/10 rounded-lg text-white focus:ring-2 focus:ring-[#D0291C]"
                />
              </div>

              <div>
                <label className="font-bold text-gray-300 block mb-1">Description:</label>
                <textarea
                  placeholder="Brief description of ingredients or preparation..."
                  value={customDesc}
                  onChange={(e) => setCustomDesc(e.target.value)}
                  className="w-full p-2.5 bg-[#1a1512] border border-white/10 rounded-lg text-white focus:ring-2 focus:ring-[#D0291C] h-20"
                />
              </div>

              <div className="flex items-center gap-4 pt-1">
                <label className="flex items-center gap-1.5 font-bold text-gray-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={customSpicy}
                    onChange={(e) => setCustomSpicy(e.target.checked)}
                    className="accent-[#D0291C] w-4 h-4"
                  />
                  <span>Spicy Dish 🌶️</span>
                </label>

                <label className="flex items-center gap-1.5 font-bold text-gray-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={customPopular}
                    onChange={(e) => setCustomPopular(e.target.checked)}
                    className="accent-[#F3A723] w-4 h-4"
                  />
                  <span>Popular ⭐</span>
                </label>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCustomModal(false)}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#D0291C] hover:bg-[#b02217] text-white rounded-lg font-bold"
                >
                  Save & Add Dish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

