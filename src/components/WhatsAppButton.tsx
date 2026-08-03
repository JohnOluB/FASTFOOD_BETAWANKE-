import React from 'react';
import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  message?: string;
  cartCount?: number;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  message = "Hi, I'd like to ask about your menu and opening hours at Fastfood Betawanke Osogbo.",
  cartCount = 0,
}) => {
  const encodedMsg = encodeURIComponent(message);
  const waUrl = `https://wa.me/2349069687025?text=${encodedMsg}`;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-2 max-w-[calc(100vw-2rem)]">
      <div className="bg-white text-[#221C18] px-3 sm:px-4 py-1.5 sm:py-2 rounded-t-xl rounded-bl-xl shadow-2xl text-[11px] sm:text-sm font-black flex items-center gap-1.5 border border-gray-200 animate-bounce max-w-full">
        <span className="truncate">Hungry? Chop Beta food now! 😋</span>
        {cartCount > 0 && (
          <span className="bg-[#D0291C] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
            {cartCount} in cart
          </span>
        )}
      </div>

      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative bg-[#2E7D32] hover:bg-[#256629] text-white p-3.5 sm:p-4 rounded-full shadow-2xl flex items-center justify-center border-4 border-[#221C18] transition-all transform hover:scale-110 active:scale-95"
        aria-label="Order via WhatsApp"
      >
        <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8 fill-current text-white" />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-[#D0291C] text-white text-xs font-black w-6 h-6 rounded-full flex items-center justify-center border-2 border-[#221C18]">
            {cartCount}
          </span>
        )}
      </a>
    </div>
  );
};
