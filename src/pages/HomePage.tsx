import React from 'react';
import { Flame, Star, ShoppingBag, Calendar, ArrowRight, Truck, Clock, ShieldCheck, Heart, Utensils } from 'lucide-react';
import { MenuItem } from '../types';
import { MenuCard } from '../components/MenuCard';
import heroBanner from '../assets/images/betawanke_hero_banner_1785605390869.jpg';

interface HomePageProps {
  setActiveTab: (tab: string) => void;
  featuredItems: MenuItem[];
  currency: 'NGN' | 'USD';
  onAddToCart: (item: MenuItem, quantity: number, selectedSwallow?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  setActiveTab,
  featuredItems,
  currency,
  onAddToCart,
}) => {
  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section — Artistic Flair Design */}
      <section className="relative bg-[#221C18] text-white overflow-hidden rounded-b-3xl border-b border-[#E66A1F]/30 shadow-2xl">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src={heroBanner}
            alt="Fastfood Betawanke Feast"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover filter brightness-50 scale-105 transform transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#221C18] via-[#221C18]/90 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Hero Copy & CTA */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-1">
                <h2 className="text-[#E66A1F] text-xl sm:text-2xl italic font-serif">
                  No go slacking...
                </h2>
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black leading-tight uppercase tracking-tight text-white">
                  Chop <span className="text-[#D0291C]">Beta</span>,<br />
                  Live Beta!
                </h1>
              </div>

              <p className="text-base sm:text-xl text-gray-200 max-w-lg leading-relaxed font-normal">
                Who give you permission to sleep on an empty stomach when hot{' '}
                <span className="text-[#F3A723] font-serif italic font-bold">Amala Abula</span> wey soft like pillow dey wait for you?! 🍲🌶️🔥
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="https://wa.me/2349069687025?text=Hello%20Fastfood%20Betawanke!%20I%20want%20to%20order%20now%20🍲🌶️"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#D0291C] hover:bg-[#b02217] text-white px-7 py-4 rounded-xl text-base sm:text-lg font-black uppercase tracking-tighter shadow-2xl transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2"
                >
                  <span>Order via WhatsApp 📲</span>
                </a>

                <div className="flex flex-col text-left border-l-2 border-[#E66A1F] pl-3 py-1">
                  <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">
                    Fast Delivery in
                  </span>
                  <span className="text-base font-black text-[#F3A723]">
                    Osogbo 🛵
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => setActiveTab('menu')}
                  className="bg-white/10 hover:bg-white/20 text-white font-bold px-5 py-2.5 rounded-xl border border-white/20 text-xs flex items-center gap-2 transition-all"
                >
                  <ShoppingBag className="w-4 h-4 text-[#F3A723]" />
                  <span>Browse Full Menu</span>
                </button>

                <button
                  onClick={() => setActiveTab('reserve')}
                  className="bg-white/10 hover:bg-white/20 text-white font-bold px-5 py-2.5 rounded-xl border border-white/20 text-xs flex items-center gap-2 transition-all"
                >
                  <Calendar className="w-4 h-4 text-[#F3A723]" />
                  <span>Reserve Table</span>
                </button>
              </div>

              {/* Quick Stats Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/10 text-xs">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#2E7D32]" />
                  <div>
                    <p className="font-bold text-white">15-30 Mins</p>
                    <p className="text-gray-400 text-[10px]">Osogbo Express</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-[#D0291C]" />
                  <div>
                    <p className="font-bold text-white">Fresh & Hot</p>
                    <p className="text-gray-400 text-[10px]">Iron Pot Aro</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-[#F3A723]" />
                  <div>
                    <p className="font-bold text-white">4.9 ★ Rating</p>
                    <p className="text-gray-400 text-[10px]">5,000+ Foodies</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#E66A1F]" />
                  <div>
                    <p className="font-bold text-white">100% Hygienic</p>
                    <p className="text-gray-400 text-[10px]">Clean Bukka</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Artistic Overlapping Featured Dish Cards */}
            <div className="lg:col-span-5 relative bg-[#1a1512] border border-white/10 p-4 sm:p-8 rounded-3xl shadow-2xl overflow-hidden flex flex-col justify-center">
              {/* Radial Blur Glow Ambient Spotlights */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#D0291C] rounded-full blur-[100px] opacity-25"></div>
                <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-[#F3A723] rounded-full blur-[100px] opacity-15"></div>
              </div>

              <div className="relative z-10 w-full space-y-4">
                {/* Card 1: The Signature */}
                <div
                  onClick={() => setActiveTab('order')}
                  className="bg-[#221C18] border border-white/10 p-4 rounded-2xl transform-none sm:transform sm:-rotate-2 shadow-2xl hover:rotate-0 hover:scale-102 transition-all cursor-pointer group"
                >
                  <div className="flex justify-between items-start mb-1.5">
                    <span className="bg-[#D0291C] text-white text-[10px] px-2.5 py-0.5 rounded-full font-black uppercase tracking-wider">
                      ⭐ BEST SELLER
                    </span>
                    <span className="text-[#F3A723] font-bold font-serif italic text-lg">
                      ₦1,500
                    </span>
                  </div>
                  <h3 className="text-lg font-black uppercase text-white group-hover:text-[#F3A723] transition-colors">
                    Amala Abula Special
                  </h3>
                  <p className="text-xs text-gray-300 mt-1 leading-snug">
                    Hot velvety dark yam flour served with silky Ewedu & creamy Gbegiri.
                  </p>
                  <div className="mt-2 pt-2 border-t border-white/10 flex justify-between items-center text-[11px]">
                    <span className="text-gray-400">Order directly</span>
                    <span className="text-[#F3A723] font-black group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                      Order Page →
                    </span>
                  </div>
                </div>

                {/* Card 2: Protein */}
                <div
                  onClick={() => setActiveTab('order')}
                  className="bg-[#221C18] border border-white/10 p-4 rounded-2xl transform-none sm:transform sm:translate-x-6 sm:rotate-3 shadow-2xl hover:rotate-0 hover:scale-102 transition-all cursor-pointer group"
                >
                  <div className="flex justify-between items-start mb-1.5">
                    <span className="bg-[#E66A1F] text-white text-[10px] px-2.5 py-0.5 rounded-full font-black uppercase tracking-wider">
                      🌶️ Extra Spicy
                    </span>
                    <span className="text-[#F3A723] font-bold font-serif italic text-lg">
                      ₦2,000
                    </span>
                  </div>
                  <h3 className="text-lg font-black uppercase text-white group-hover:text-[#F3A723] transition-colors">
                    Ogunfe Goat Meat
                  </h3>
                  <p className="text-xs text-gray-300 mt-1 leading-snug">
                    Tender, slow-cooked local goat meat steeped in spicy peppered broth.
                  </p>
                  <div className="mt-2 pt-2 border-t border-white/10 flex justify-between items-center text-[11px]">
                    <span className="text-gray-400">Order directly</span>
                    <span className="text-[#F3A723] font-black group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                      Order Page →
                    </span>
                  </div>
                </div>

                {/* Card 3: Rice */}
                <div
                  onClick={() => setActiveTab('order')}
                  className="bg-[#221C18] border border-white/10 p-4 rounded-2xl transform-none sm:transform sm:-rotate-1 shadow-2xl hover:rotate-0 hover:scale-102 transition-all cursor-pointer group"
                >
                  <div className="flex justify-between items-start mb-1.5">
                    <span className="bg-white/10 text-white text-[10px] px-2.5 py-0.5 rounded-full font-black uppercase tracking-wider border border-white/10">
                      🔥 Firewood Smoky
                    </span>
                    <span className="text-[#F3A723] font-bold font-serif italic text-lg">
                      ₦2,500
                    </span>
                  </div>
                  <h3 className="text-lg font-black uppercase text-white group-hover:text-[#F3A723] transition-colors">
                    Party Jollof Rice
                  </h3>
                  <p className="text-xs text-gray-300 mt-1 leading-snug">
                    Firewood infused rice with smoked peppers, dodo, and slaw.
                  </p>
                  <div className="mt-2 pt-2 border-t border-white/10 flex justify-between items-center text-[11px]">
                    <span className="text-gray-400">Order directly</span>
                    <span className="text-[#F3A723] font-black group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                      Order Page →
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Bestsellers Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <div className="flex items-center gap-2 text-[#E66A1F] font-bold text-xs uppercase tracking-wider">
              <Flame className="w-4 h-4 fill-current text-[#F3A723]" />
              <span>Most Ordered in Osogbo</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Betawanke Bestsellers & Specials
            </h2>
          </div>

          <button
            onClick={() => setActiveTab('menu')}
            className="text-xs font-bold text-[#F3A723] hover:text-white flex items-center gap-1 group bg-white/5 px-3 py-2 rounded-xl border border-white/10"
          >
            <span>See All Dishes ({featuredItems.length})</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredItems.slice(0, 8).map((item) => (
            <MenuCard
              key={item.id}
              item={item}
              currency={currency}
              onAddToCart={onAddToCart}
              onGoToOrder={() => setActiveTab('order')}
            />
          ))}
        </div>
      </section>

      {/* Why Osogbo Loves Betawanke Section */}
      <section className="bg-[#1a1512] text-white py-14 px-4 sm:px-6 lg:px-8 rounded-3xl max-w-7xl mx-auto shadow-2xl relative overflow-hidden border border-[#E66A1F]/30">
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <span className="bg-[#E66A1F] text-white text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-widest">
            The Betawanke Difference
          </span>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            "No Slacking, No Story — Pure Authentic Osogbo Bukka Flavor!"
          </h2>

          <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
            Located right at Ofatedo Road, along Ebunoluwa School Road, Osogbo Ofatedo, Osogbo 232111, Osun, Fastfood Betawanke brings the real soul of Southwestern Nigerian Bukka delicacies to your doorstep. From dark velvet Amala kneaded to perfection to goat meat Ogunfe so soft it melts in your mouth!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 text-left">
            <div className="bg-[#221C18] border border-white/10 p-5 rounded-2xl space-y-2 shadow-lg">
              <div className="w-10 h-10 rounded-xl bg-[#D0291C] flex items-center justify-center font-bold text-white">
                🍲
              </div>
              <h3 className="font-bold text-base text-[#F3A723]">Traditional Iron Pots</h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                We slow-cook our Ogunfe goat meat and soups in authentic iron Aro pots over gentle heat to lock in natural juices.
              </p>
            </div>

            <div className="bg-[#221C18] border border-white/10 p-5 rounded-2xl space-y-2 shadow-lg">
              <div className="w-10 h-10 rounded-xl bg-[#E66A1F] flex items-center justify-center font-bold text-white">
                🔥
              </div>
              <h3 className="font-bold text-base text-[#F3A723]">Firewood Smoked Jollof</h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Our Party Jollof gets its legendary smoky aroma from real firewood coals and smoked bell pepper puree.
              </p>
            </div>

            <div className="bg-[#221C18] border border-white/10 p-5 rounded-2xl space-y-2 shadow-lg">
              <div className="w-10 h-10 rounded-xl bg-[#2E7D32] flex items-center justify-center font-bold text-white">
                📦
              </div>
              <h3 className="font-bold text-base text-[#F3A723]">Eco Kraft Packaging</h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Hot meals sealed tight in leak-proof kraft boxes so your food arrives steaming hot anywhere in Osogbo.
              </p>
            </div>
          </div>

          <div className="pt-2 flex justify-center">
            <button
              onClick={() => setActiveTab('menu')}
              className="bg-[#D0291C] hover:bg-[#b02217] text-white font-black px-8 py-3.5 rounded-xl shadow-xl flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95 text-xs uppercase tracking-wider"
            >
              <span>Order Your Hot Meal Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Local Reviews Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-[#E66A1F] font-bold text-xs uppercase tracking-wider">
            Verified Customer Love
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            What Osogbo Foodies Are Saying
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#1a1512] p-6 rounded-2xl border border-white/10 shadow-xl space-y-3">
            <div className="flex items-center gap-1 text-[#F3A723]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-xs text-gray-300 italic leading-relaxed">
              "Their Amala Abula Special is the best in all of Osogbo! The Ogunfe goat meat is so tender and soft like pillow. Delivery to UNIOSUN campus took less than 25 minutes!"
            </p>
            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="font-bold text-white">Adewale T.</span>
              <span className="text-[#F3A723] font-medium">UNIOSUN Student</span>
            </div>
          </div>

          <div className="bg-[#1a1512] p-6 rounded-2xl border border-white/10 shadow-xl space-y-3">
            <div className="flex items-center gap-1 text-[#F3A723]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-xs text-gray-300 italic leading-relaxed">
              "We ordered the Betawanke Mega Bukka Family Feast for our weekend gathering in Oke-Fia. The Jollof rice smoke was on point and the Zobo drink was icy cold!"
            </p>
            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="font-bold text-white">Mrs. Folake A.</span>
              <span className="text-[#F3A723] font-medium">Oke-Fia Resident</span>
            </div>
          </div>

          <div className="bg-[#1a1512] p-6 rounded-2xl border border-white/10 shadow-xl space-y-3">
            <div className="flex items-center gap-1 text-[#F3A723]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-xs text-gray-300 italic leading-relaxed">
              "The Ofada Rice with Ayamase in banana leaves is pure perfection. I order via WhatsApp every Friday afternoon for my office at Ogo-Oluwa Junction!"
            </p>
            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="font-bold text-white">Engr. Bamidele O.</span>
              <span className="text-[#F3A723] font-medium">Ogo-Oluwa Junction</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
