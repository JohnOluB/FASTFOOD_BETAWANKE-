import React, { useState } from 'react';
import { ShoppingBag, Utensils, Phone, Menu, X, Flame, Sparkles, Code2 } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, cartCount }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: string; label: string; badge?: number | null }[] = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Menu' },
    { id: 'reserve', label: 'Reserve' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#221C18] text-white border-b border-[#E66A1F]/30 shadow-xl">
      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 text-left focus:outline-none group"
        >
          <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-[#D0291C] to-[#E66A1F] p-0.5 shadow-md group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#221C18] rounded-full flex items-center justify-center border border-[#F3A723]/50">
              <Utensils className="w-6 h-6 text-[#F3A723] transform group-hover:rotate-12 transition-transform" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xl tracking-tight text-white group-hover:text-[#F3A723] transition-colors">
                BETAWANKE
              </span>
              <span className="bg-[#D0291C] text-[10px] text-white font-bold px-1.5 py-0.5 rounded tracking-wider uppercase">
                FASTFOOD
              </span>
            </div>
            <p className="text-xs text-[#F3A723] font-medium tracking-wide">
              Chop Beta, Live Beta! • Osogbo
            </p>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3.5 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#D0291C] text-white shadow-md'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge !== null && (
                  <span className="bg-[#F3A723] text-[#221C18] text-xs font-black px-1.5 py-0.2 rounded-full min-w-[18px] text-center">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3"> 
          <button
            onClick={() => handleNavClick('order')}
            className="relative flex items-center gap-2 bg-[#D0291C] hover:bg-[#b02217] text-white px-4 py-2 rounded-lg font-black text-sm uppercase tracking-tight shadow-md transition-all active:scale-95"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Order</span>
            {cartCount > 0 && (
              <span className="bg-[#F3A723] text-[#221C18] font-black text-xs px-2 py-0.5 rounded-full">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-lg text-gray-300 hover:text-white bg-white/10 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-[#F3A723]" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#221C18] border-b border-[#E66A1F]/30 px-4 py-4 space-y-2 animate-fadeIn">
          {/* Order Page direct access button */}
          <button
            onClick={() => handleNavClick('order')}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-black text-left transition-all mb-1 ${
              activeTab === 'order'
                ? 'bg-[#D0291C] text-white shadow-md'
                : 'bg-[#D0291C]/20 border border-[#D0291C]/50 text-white hover:bg-[#D0291C]/30'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-[#F3A723]" />
              <span className="uppercase tracking-tight text-sm">Order / View Cart</span>
            </div>
            <span className="bg-[#F3A723] text-[#221C18] font-black text-xs px-2.5 py-0.5 rounded-full">
              {cartCount > 0 ? `${cartCount} ${cartCount === 1 ? 'item' : 'items'}` : '0 items'}
            </span>
          </button>

          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg font-bold text-left transition-all ${
                  isActive
                    ? 'bg-[#D0291C] text-white'
                    : 'text-gray-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge !== null && (
                  <span className="bg-[#F3A723] text-[#221C18] font-black text-xs px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
            <a
              href="https://wa.me/2349069687025"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center py-2.5 bg-[#2E7D32] hover:bg-[#256629] text-white font-bold rounded-lg text-sm flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>WhatsApp Quick Order (0906 968 7025)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
