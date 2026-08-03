import React, { useState, useEffect, useCallback } from 'react';
import { MenuItem, CartItem } from './types';
import { INITIAL_MENU_ITEMS } from './data/menu';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { OrderPage } from './pages/OrderPage';
import { ReservePage } from './pages/ReservePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [currency, setCurrency] = useState<'NGN' | 'USD'>('NGN');
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);

  // Cart state persisted in localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('betawanke_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('betawanke_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Error saving cart state:', e);
    }
  }, [cart]);

  // Handler: Add dish to cart
  const handleAddToCart = useCallback((item: MenuItem, quantity: number = 1, selectedSwallow?: string) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (c) => c.item.id === item.id && c.selectedSwallow === selectedSwallow
      );

      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prevCart, { item, quantity, selectedSwallow }];
      }
    });
  }, []);

  // Handler: Remove item from cart
  const handleRemoveItem = useCallback((index: number) => {
    setCart((prevCart) => prevCart.filter((_, i) => i !== index));
  }, []);

  // Handler: Update cart item quantity
  const handleUpdateQuantity = useCallback((index: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(index);
      return;
    }
    setCart((prevCart) => {
      const updated = [...prevCart];
      updated[index].quantity = newQty;
      return updated;
    });
  }, [handleRemoveItem]);

  // Handler: Clear entire cart
  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  // Handler: Add dynamic custom menu item
  const handleAddCustomMenuItem = useCallback((newItem: MenuItem) => {
    setMenuItems((prev) => [newItem, ...prev]);
  }, []);

  const totalCartCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  const handleGoToOrder = useCallback(() => setActiveTab('order'), []);
  return (
    <div className="min-h-screen flex flex-col bg-[#221C18] text-white font-sans selection:bg-[#D0291C] selection:text-white">
      {/* Top Header Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={totalCartCount}
      />

      {/* Main Page Area */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <HomePage
            setActiveTab={setActiveTab}
            featuredItems={menuItems}
            currency={currency}
            onAddToCart={handleAddToCart}
          />
        )}

        {activeTab === 'menu' && (
          <MenuPage
            menuItems={menuItems}
            currency={currency}
            setCurrency={setCurrency}
            onAddToCart={handleAddToCart}
            onAddCustomMenuItem={handleAddCustomMenuItem}
            onGoToOrder={handleGoToOrder}
          />
        )}

        {activeTab === 'order' && (
          <OrderPage
            cart={cart}
            currency={currency}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'reserve' && <ReservePage setActiveTab={setActiveTab} />}

        {activeTab === 'about' && <AboutPage setActiveTab={setActiveTab} />}

        {activeTab === 'contact' && <ContactPage />}
      </main>

      {/* Floating Sticky WhatsApp Button */}
      <WhatsAppButton cartCount={totalCartCount} />

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}
