import React, { useState } from 'react';
import { MapPin, Phone, Instagram, Clock, Truck, Utensils, Code2, Check, Copy, X, MessageCircle } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  const [showEmbedModal, setShowEmbedModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const embedCodeSnippet = `<!-- Fastfood Betawanke Official Footer Widget -->
<div style="background-color:#221C18; color:#ffffff; font-family:sans-serif; padding:20px; border-radius:12px; border:2px solid #E66A1F;">
  <h3 style="color:#F3A723; margin:0 0 8px 0;">Fastfood Betawanke — Osogbo, Nigeria</h3>
  <p style="margin:0 0 12px 0; font-size:14px; color:#e0e0e0;">Ofatedo Road, along ebunoluwa school road Osogbo Ofatedo, Osogbo 232111, Osun</p>
  <a href="https://wa.me/2349069687025" target="_blank" style="background-color:#2E7D32; color:#ffffff; padding:10px 18px; border-radius:20px; text-decoration:none; font-weight:bold; display:inline-block;">Order via WhatsApp (0906 968 7025)</a>
</div>`;

  const handleCopyEmbed = () => {
    navigator.clipboard.writeText(embedCodeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <footer className="bg-[#221C18] text-white border-t border-[#E66A1F]/30 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#D0291C] flex items-center justify-center border border-[#F3A723]">
                <Utensils className="w-5 h-5 text-[#F3A723]" />
              </div>
              <div>
                <h3 className="font-extrabold text-lg tracking-tight text-white">
                  FASTFOOD BETAWANKE
                </h3>
                <p className="text-xs text-[#F3A723] font-semibold">
                  Chop Beta, Live Beta!
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              Osogbo's premier authentic fast food Bukka. Serving rich Amala Abula, tender Ogunfe goat meat, smoky firewood Jollof, and cold refreshing Zobo!
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://instagram.com/fastfood_betawanke"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-white/5 hover:bg-[#D0291C] text-[#F3A723] hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/2349069687025"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-white/5 hover:bg-[#2E7D32] text-[#2E7D32] hover:text-white transition-colors"
                aria-label="WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Location & Hours */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-sm text-[#F3A723] tracking-wide uppercase flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#D0291C]" />
              <span>Location & Hours</span>
            </h4>
            <p className="text-gray-300 leading-relaxed">
              Ofatedo Road, along ebunoluwa school road Osogbo Ofatedo, Osogbo 232111, Osun.
            </p>
            <div className="space-y-1.5 pt-1 text-gray-300">
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#E66A1F]" />
                <span><strong className="text-white">Mon – Sat:</strong> 8:00 AM – 9:00 PM</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#E66A1F]" />
                <span><strong className="text-white">Sunday:</strong> 12:00 PM – 8:00 PM</span>
              </div>
            </div>
            <div className="pt-2 space-y-1">
              <a
                href="https://wa.me/2349069687025"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2E7D32] hover:underline font-extrabold flex items-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4 fill-current text-[#2E7D32]" />
                <span>WhatsApp: 0906 968 7025</span>
              </a>
              <a
                href="tel:09069687025"
                className="text-gray-300 hover:text-white font-bold block text-[11px]"
              >
                📞 Direct Phone: 0906 968 7025
              </a>
            </div>
          </div>

          {/* Osogbo Delivery Coverage */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-sm text-[#F3A723] tracking-wide uppercase flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#2E7D32]" />
              <span>Fast Osogbo Delivery</span>
            </h4>
            <p className="text-gray-300">
              Doorstep fast delivery available across all major Osogbo zones:
            </p>
            <ul className="grid grid-cols-2 gap-x-2 gap-y-1 text-gray-400">
              <li>• Oke-Fia</li>
              <li>• Alekuwodo</li>
              <li>• Ogo-Oluwa</li>
              <li>• Biket Axis</li>
              <li>• Lameco Rd</li>
              <li>• Dada Estate</li>
              <li>• UNIOSUN Campus</li>
              <li>• Station Rd</li>
            </ul>
          </div>

          {/* Quick Links & Developer Tools */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-sm text-[#F3A723] tracking-wide uppercase">
              Quick Navigation
            </h4>
            <div className="flex flex-col space-y-2 text-gray-300 font-medium">
              <button onClick={() => setActiveTab('menu')} className="text-left hover:text-[#F3A723]">
                🍲 View Full Menu & Prices
              </button>
              <button onClick={() => setActiveTab('order')} className="text-left hover:text-[#F3A723]">
                📦 Online Order & Cart
              </button>
              <button onClick={() => setActiveTab('reserve')} className="text-left hover:text-[#F3A723]">
                🍽️ Reserve Table / Family Feast
              </button>
              <button onClick={() => setActiveTab('brand-sheet')} className="text-left hover:text-[#F3A723] flex items-center gap-1 text-[#E66A1F]">
                <Code2 className="w-3.5 h-3.5" />
                <span>Brand Sheet & Gemini AI Caption Generator</span>
              </button>
              <button
                onClick={() => setShowEmbedModal(true)}
                className="mt-2 text-left bg-white/5 hover:bg-white/10 text-[#F3A723] border border-white/10 px-3 py-1.5 rounded text-xs font-bold inline-flex items-center gap-1.5"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Get HTML Footer Embed Snippet</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom copyright & tagline */}
        <div className="pt-8 text-center text-xs text-gray-400 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            © {new Date().getFullYear()} Fastfood Betawanke Osogbo. All rights reserved.
          </p>
          <p className="text-[#F3A723] font-semibold">
            "Chop Beta, Live Beta!" • Home of Authentic Osogbo Delicacies 🇳🇬
          </p>
        </div>
      </div>

      {/* HTML Footer Embed Snippet Modal */}
      {showEmbedModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#221C18] border border-[#E66A1F] rounded-2xl p-6 max-w-lg w-full text-left space-y-4 shadow-2xl relative">
            <button
              onClick={() => setShowEmbedModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <Code2 className="w-5 h-5 text-[#F3A723]" />
              <h3 className="font-bold text-lg text-white">Developer HTML Embed Snippet</h3>
            </div>
            <p className="text-xs text-gray-300">
              Copy this HTML snippet to embed the official Fastfood Betawanke widget on external websites:
            </p>
            <pre className="bg-black/60 p-3 rounded-lg text-xs font-mono text-green-400 overflow-x-auto whitespace-pre-wrap border border-white/10">
              {embedCodeSnippet}
            </pre>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={handleCopyEmbed}
                className="bg-[#D0291C] hover:bg-[#b02217] text-white px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied Snippet!' : 'Copy HTML Code'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
