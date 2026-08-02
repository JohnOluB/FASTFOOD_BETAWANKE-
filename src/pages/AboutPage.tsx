import React from 'react';
import { Utensils, Heart, ShieldCheck, Flame, MapPin, Clock, ArrowRight } from 'lucide-react';
import heroBanner from '../assets/images/betawanke_hero_banner_1785605390869.jpg';
import amalaImg from '../assets/images/amala_abula_special_1785605349078.jpg';

interface AboutPageProps {
  setActiveTab: (tab: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ setActiveTab }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Header Banner */}
      <div className="bg-[#221C18] text-white p-8 sm:p-12 rounded-3xl border border-[#E66A1F]/30 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 space-y-3 max-w-2xl">
          <span className="bg-[#D0291C] text-white text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider">
            Our Osogbo Heritage
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            The Story of Fastfood Betawanke
          </h1>
          <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
            From humble Southwestern Nigerian roots to Osogbo's most beloved authentic Bukka fast food destination!
          </p>
        </div>
      </div>

      {/* Main Story Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4 text-xs sm:text-sm text-gray-300 leading-relaxed">
          <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Utensils className="w-6 h-6 text-[#D0291C]" />
            <span>Chop Beta, Live Beta!</span>
          </h2>

          <p>
            Fastfood Betawanke was founded with a single passionate mission: to bring the authentic, rich flavor of Southwestern Nigerian Bukka delicacies to the vibrant city of Osogbo, without compromising on hygiene, speed, or quality.
          </p>

          <p>
            At our kitchen at <strong className="text-white">Ofatedo Road, along ebunoluwa school road Osogbo Ofatedo, Osogbo 232111, Osun</strong>, every single dish is prepared with traditional reverence. Our dark yam flour (Amala) is hand-kneaded until silky smooth, our Ewedu and Gbegiri are cooked fresh daily, and our signature Ogunfe goat meat is slow-cooked in traditional iron Aro pots until soft and juicy!
          </p>

          <p>
            Whether you are a busy worker in Ogo-Oluwa, a student at UNIOSUN, or a family enjoying a weekend feast, Fastfood Betawanke guarantees hot, delicious meals delivered right to your doorstep anywhere in Osogbo!
          </p>

          <div className="pt-2">
            <button
              onClick={() => setActiveTab('menu')}
              className="bg-[#D0291C] hover:bg-[#b02217] text-white font-extrabold px-6 py-3 rounded-xl shadow-md flex items-center gap-2 text-xs uppercase tracking-wider"
            >
              <span>Explore Menu & Order</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl group">
          <img
            src={amalaImg}
            alt="Authentic Amala Abula"
            referrerPolicy="no-referrer"
            className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#221C18]/90 via-transparent to-transparent flex items-end p-6">
            <div className="text-white">
              <span className="text-[#F3A723] font-bold text-xs uppercase tracking-wider block">
                Signature Amala Abula & Ogunfe
              </span>
              <p className="font-extrabold text-base">"Soft like pillow, spiced to perfection!"</p>
            </div>
          </div>
        </div>
      </div>

      {/* Core Values Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-[#1a1512] text-white p-6 rounded-2xl border border-white/10 shadow-xl space-y-2">
          <div className="w-10 h-10 rounded-xl bg-[#D0291C]/20 flex items-center justify-center text-[#D0291C] border border-[#D0291C]/30">
            <Flame className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-white">100% Authentic Recipes</h3>
          <p className="text-xs text-gray-300 leading-relaxed">
            No shortcuts. Real firewood smoke for Jollof, unpolished Ofada rice wrapped in leaves, and organic hibiscus Zobo.
          </p>
        </div>

        <div className="bg-[#1a1512] text-white p-6 rounded-2xl border border-white/10 shadow-xl space-y-2">
          <div className="w-10 h-10 rounded-xl bg-[#E66A1F]/20 flex items-center justify-center text-[#E66A1F] border border-[#E66A1F]/30">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-white">Clean & Hygienic Kitchen</h3>
          <p className="text-xs text-gray-300 leading-relaxed">
            Strict kitchen cleanliness standards, eco-friendly food grade packaging, and well-trained Bukka chefs.
          </p>
        </div>

        <div className="bg-[#1a1512] text-white p-6 rounded-2xl border border-white/10 shadow-xl space-y-2">
          <div className="w-10 h-10 rounded-xl bg-[#2E7D32]/20 flex items-center justify-center text-[#2E7D32] border border-[#2E7D32]/30">
            <Heart className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-white">Osogbo Community First</h3>
          <p className="text-xs text-gray-300 leading-relaxed">
            Proudly serving local workers, residents, UNIOSUN students, and visitors across all Osogbo delivery zones.
          </p>
        </div>
      </div>
    </div>
  );
};
