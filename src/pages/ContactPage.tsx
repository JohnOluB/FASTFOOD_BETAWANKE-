import React, { useState } from 'react';
import { MapPin, Phone, Instagram, Clock, Truck, Send, Check, MessageCircle } from 'lucide-react';
import { OSOGBO_DELIVERY_ZONES } from '../data/menu';

export const ContactPage: React.FC = () => {
  const [formSent, setFormSent] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => setFormSent(false), 4000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-[#221C18] text-white p-6 sm:p-10 rounded-3xl border border-[#E66A1F]/30 shadow-xl text-center space-y-2">
        <span className="bg-[#2E7D32] text-white text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider">
          Get in Touch With Betawanke
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
          Contact & Location Details
        </h1>
        <p className="text-gray-300 text-xs sm:text-sm max-w-lg mx-auto">
          We are ready to take your order or answer your enquiries! Drop by our restaurant or reach out on WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Info Cards */}
        <div className="space-y-6">
          <div className="bg-[#1a1512] text-white rounded-2xl p-6 border border-white/10 shadow-xl space-y-4">
            <h2 className="font-extrabold text-white text-base border-b border-white/10 pb-3 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#D0291C]" />
              <span>Physical Address</span>
            </h2>

            <p className="text-xs text-gray-300 leading-relaxed font-medium">
              Ofatedo Road, along ebunoluwa school road Osogbo Ofatedo, Osogbo 232111, Osun
            </p>

            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href="https://wa.me/2349069687025"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#2E7D32] hover:bg-[#256629] text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-md"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp: 0906 968 7025</span>
              </a>

              <a
                href="tel:+2349069687025"
                className="bg-white/10 hover:bg-white/20 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5"
              >
                <Phone className="w-4 h-4 text-[#F3A723]" />
                <span>Call 0906 968 7025</span>
              </a>
            </div>
          </div>

          <div className="bg-[#1a1512] text-white rounded-2xl p-6 border border-white/10 shadow-xl space-y-4">
            <h2 className="font-extrabold text-white text-base border-b border-white/10 pb-3 flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#E66A1F]" />
              <span>Opening Hours & Orders</span>
            </h2>

            <div className="space-y-2 text-xs text-gray-300">
              <div className="flex justify-between py-1 border-b border-white/10">
                <span className="font-bold">Monday – Saturday:</span>
                <span className="text-[#F3A723] font-extrabold">8:00 AM – 9:00 PM</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="font-bold">Sunday:</span>
                <span className="text-[#F3A723] font-extrabold">12:00 PM – 8:00 PM</span>
              </div>
            </div>
          </div>

          <div className="bg-[#1a1512] text-white rounded-2xl p-6 border border-white/10 shadow-xl space-y-3">
            <h2 className="font-extrabold text-white text-base border-b border-white/10 pb-3 flex items-center gap-2">
              <Truck className="w-5 h-5 text-[#2E7D32]" />
              <span>Osogbo Delivery Zones</span>
            </h2>

            <div className="grid grid-cols-2 gap-2 text-xs">
              {OSOGBO_DELIVERY_ZONES.map((zone) => (
                <div key={zone.name} className="bg-[#221C18] p-2 rounded-lg border border-white/10">
                  <p className="font-bold text-white">{zone.name}</p>
                  <p className="text-[11px] text-[#F3A723]">₦{zone.feeNgn} • {zone.estTime}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Message Form & Map Card */}
        <div className="space-y-6">
          <div className="bg-[#1a1512] text-white rounded-2xl p-6 border border-white/10 shadow-xl space-y-4">
            <h2 className="font-extrabold text-white text-base border-b border-white/10 pb-3">
              Send Us a Message
            </h2>

            {formSent ? (
              <div className="bg-[#2E7D32]/20 border border-[#2E7D32]/40 text-white p-4 rounded-xl text-xs font-bold flex items-center gap-2">
                <Check className="w-5 h-5 text-[#2E7D32]" />
                <span>Message sent successfully! Our Osogbo team will respond shortly.</span>
              </div>
            ) : (
              <form onSubmit={handleSendMessage} className="space-y-3 text-xs">
                <div>
                  <label className="font-bold text-gray-300 block mb-1">Your Name:</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Tayo Ogundipe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-2.5 bg-[#221C18] border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-[#D0291C]"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-300 block mb-1">Phone / WhatsApp:</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 0813 456 7890"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-2.5 bg-[#221C18] border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-[#D0291C]"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-300 block mb-1">Your Message or Enquiry:</label>
                  <textarea
                    required
                    placeholder="Type your message, catering request, or enquiry..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full p-2.5 bg-[#221C18] border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-[#D0291C] h-28"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#D0291C] hover:bg-[#b02217] text-white font-extrabold py-3 rounded-xl shadow-md flex items-center justify-center gap-2 text-xs uppercase tracking-wider"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Direct Message</span>
                </button>
              </form>
            )}
          </div>

          {/* Interactive Visual Map Card */}
          <div className="bg-[#221C18] text-white rounded-2xl p-6 border border-[#E66A1F]/30 shadow-md space-y-3">
            <h3 className="font-bold text-sm text-[#F3A723] flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#D0291C]" />
              <span>Location Landmark Guide</span>
            </h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              We are located at <strong>Ofatedo Road, along Ebunoluwa School Road, Osogbo Ofatedo, Osogbo 232111, Osun State</strong>. Look out for the bright Fastfood Betawanke Bukka signboard!
            </p>
            <a
              href="https://maps.google.com/?q=Ofatedo+Road+Ebunoluwa+School+Osogbo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#E66A1F] hover:bg-[#c95712] text-white font-bold px-4 py-2 rounded-lg text-xs"
            >
              Open Directions in Google Maps 🗺️
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
