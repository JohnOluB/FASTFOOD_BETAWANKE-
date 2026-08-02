import React, { useState } from 'react';
import { Calendar, Clock, Users, Utensils, CheckCircle2, Phone, MessageCircle, AlertCircle } from 'lucide-react';
import { ReservationForm } from '../types';
import { isValidNigerianPhone, isDateTimeInPast } from '../utils/validation';

interface ReservePageProps {
  setActiveTab: (tab: string) => void;
}

export const ReservePage: React.FC<ReservePageProps> = ({ setActiveTab }) => {
  const todayStr = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState<ReservationForm>({
    fullName: '',
    phoneNumber: '',
    email: '',
    date: todayStr,
    time: '13:00',
    guestCount: 2,
    seatingArea: 'Indoor Bukka AC',
    specialOccasion: 'Family Feast',
    additionalRequests: '',
  });

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const validateForm = (): boolean => {
    setErrorMsg(null);

    if (!form.fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return false;
    }

    if (!form.phoneNumber.trim() || !isValidNigerianPhone(form.phoneNumber)) {
      setErrorMsg('Please enter a valid Nigerian phone number (e.g. 0906 968 7025 or 0813 456 7890).');
      return false;
    }

    if (!form.guestCount || !Number.isInteger(Number(form.guestCount)) || Number(form.guestCount) <= 0) {
      setErrorMsg('Party size / number of guests must be a positive number (at least 1 person).');
      return false;
    }

    if (isDateTimeInPast(form.date, form.time)) {
      setErrorMsg('Reservation date and time cannot be in the past. Please select a future date and time.');
      return false;
    }

    return true;
  };

  const buildWhatsAppReservationMessage = () => {
    let msg = `Table reservation request from ${form.fullName}:\n`;
    msg += `- Date: ${form.date}\n`;
    msg += `- Time: ${form.time}\n`;
    msg += `- Guests: ${form.guestCount} Persons\n`;
    msg += `- Seating Area: ${form.seatingArea}\n`;
    msg += `- Occasion: ${form.specialOccasion || 'General Dining'}\n`;
    msg += `- Phone: ${form.phoneNumber}\n`;
    if (form.additionalRequests) {
      msg += `- Notes: ${form.additionalRequests}\n`;
    }
    msg += `\nPlease confirm our table reservation at Ofatedo Road, along Ebunoluwa School Road, Osogbo! Chop Beta Food! 🇳🇬`;
    return msg;
  };

  const handleWhatsAppReserve = () => {
    if (!validateForm()) return;

    const text = buildWhatsAppReservationMessage();
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/2349069687025?text=${encoded}`, '_blank');
    setSubmitted(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-[#221C18] text-white p-6 sm:p-10 rounded-3xl border border-[#E66A1F]/30 shadow-xl text-center space-y-3">
        <span className="bg-[#F3A723] text-[#221C18] text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider">
          Dine-In & Group Bukka Feasts
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
          Reserve a Table or Bukka Feast
        </h1>
        <p className="text-gray-300 text-xs sm:text-sm max-w-xl mx-auto">
          Planning a family meal, birthday party, office lunch, or UNIOSUN celebration? Reserve your preferred spot at Ofatedo Road, along Ebunoluwa School Road, Osogbo Ofatedo!
        </p>
      </div>

      {submitted ? (
        /* Reservation Success Confirmation Card */
        <div className="bg-[#1a1512] text-white rounded-3xl p-8 sm:p-10 border border-white/10 shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 bg-[#2E7D32]/20 rounded-full flex items-center justify-center mx-auto text-[#2E7D32] border border-[#2E7D32]/30">
            <CheckCircle2 className="w-10 h-10 text-[#2E7D32]" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-white">
              Reservation Details Formatted!
            </h2>
            <p className="text-xs text-gray-300 max-w-md mx-auto">
              Thank you, <strong className="text-[#F3A723]">{form.fullName}</strong>! We have formatted your reservation for <strong className="text-white">{form.guestCount} guests</strong> on <strong className="text-white">{form.date} at {form.time}</strong>.
            </p>
          </div>

          <div className="bg-[#221C18] p-4 rounded-2xl max-w-md mx-auto text-left text-xs space-y-2 border border-white/10 text-gray-300">
            <p><strong className="text-white">Location:</strong> Ofatedo Road, along ebunoluwa school road Osogbo Ofatedo, Osogbo 232111, Osun</p>
            <p><strong className="text-white">Seating Area:</strong> {form.seatingArea}</p>
            <p><strong className="text-white">Contact Phone:</strong> {form.phoneNumber}</p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={handleWhatsAppReserve}
              className="bg-[#2E7D32] hover:bg-[#256629] text-white font-bold px-6 py-3.5 rounded-xl text-xs flex items-center gap-2 shadow-md w-full sm:w-auto justify-center uppercase tracking-wider"
            >
              <MessageCircle className="w-4 h-4 fill-current text-white" />
              <span>Confirm on WhatsApp (0906 968 7025)</span>
            </button>

            <button
              onClick={() => setSubmitted(false)}
              className="bg-white/10 hover:bg-white/20 text-white font-bold px-5 py-3.5 rounded-xl text-xs w-full sm:w-auto"
            >
              Modify Details
            </button>
          </div>
        </div>
      ) : (
        /* Reservation Form */
        <form onSubmit={handleSubmit} className="bg-[#1a1512] text-white rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl space-y-6">
          {errorMsg && (
            <div className="bg-[#D0291C]/20 border border-[#D0291C]/50 text-white p-4 rounded-xl text-xs font-bold flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-[#D0291C] shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
            <div>
              <label className="font-bold text-gray-300 block mb-1">Full Name: *</label>
              <input
                type="text"
                required
                placeholder="e.g. Adebayo Ogunlesi"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="w-full p-3 bg-[#221C18] border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-[#D0291C]"
              />
            </div>

            <div>
              <label className="font-bold text-gray-300 block mb-1">WhatsApp Phone Number: *</label>
              <input
                type="tel"
                required
                placeholder="e.g. 0906 968 7025"
                value={form.phoneNumber}
                onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
                className="w-full p-3 bg-[#221C18] border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-[#D0291C]"
              />
            </div>

            <div>
              <label className="font-bold text-gray-300 block mb-1">Reservation Date: *</label>
              <input
                type="date"
                required
                min={todayStr}
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full p-3 bg-[#221C18] border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-[#D0291C]"
              />
            </div>

            <div>
              <label className="font-bold text-gray-300 block mb-1">Arrival Time: *</label>
              <select
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                className="w-full p-3 bg-[#221C18] border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-[#D0291C] font-medium"
              >
                <option value="09:00" className="bg-[#221C18]">09:00 AM (Breakfast)</option>
                <option value="11:30" className="bg-[#221C18]">11:30 AM (Early Lunch)</option>
                <option value="13:00" className="bg-[#221C18]">01:00 PM (Peak Lunch)</option>
                <option value="15:30" className="bg-[#221C18]">03:30 PM (Afternoon Feast)</option>
                <option value="18:00" className="bg-[#221C18]">06:00 PM (Dinner)</option>
                <option value="20:00" className="bg-[#221C18]">08:00 PM (Late Dinner)</option>
              </select>
            </div>

            <div>
              <label className="font-bold text-gray-300 block mb-1">Party Size (Number of Guests): *</label>
              <input
                type="number"
                min={1}
                max={50}
                required
                value={form.guestCount}
                onChange={(e) => setForm({ ...form, guestCount: Math.max(1, parseInt(e.target.value) || 1) })}
                className="w-full p-3 bg-[#221C18] border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-[#D0291C]"
              />
            </div>

            <div>
              <label className="font-bold text-gray-300 block mb-1">Preferred Seating Area:</label>
              <select
                value={form.seatingArea}
                onChange={(e) => setForm({ ...form, seatingArea: e.target.value as any })}
                className="w-full p-3 bg-[#221C18] border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-[#D0291C] font-medium"
              >
                <option value="Indoor Bukka AC" className="bg-[#221C18]">Indoor Bukka AC Dining</option>
                <option value="VIP Dining" className="bg-[#221C18]">VIP Private Dining Area</option>
                <option value="Outdoor Terrace" className="bg-[#221C18]">Outdoor Breeze Terrace</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="font-bold text-gray-300 block mb-1">Special Occasion / Purpose:</label>
              <select
                value={form.specialOccasion}
                onChange={(e) => setForm({ ...form, specialOccasion: e.target.value })}
                className="w-full p-3 bg-[#221C18] border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-[#D0291C] font-medium"
              >
                <option value="Family Feast" className="bg-[#221C18]">Family Feast / Weekend Outing</option>
                <option value="Birthday Celebration" className="bg-[#221C18]">Birthday Celebration 🥳</option>
                <option value="UNIOSUN Student Outing" className="bg-[#221C18]">UNIOSUN Student Outing 🎓</option>
                <option value="Business/Office Lunch" className="bg-[#221C18]">Business / Office Lunch</option>
                <option value="General Dining" className="bg-[#221C18]">General Dining</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="font-bold text-gray-300 block mb-1">Special Requests / Pre-Order Dish Notes:</label>
              <textarea
                placeholder="e.g. Reserve 1x Betawanke Mega Bukka Family Feast tray in advance, high chair needed for child..."
                value={form.additionalRequests}
                onChange={(e) => setForm({ ...form, additionalRequests: e.target.value })}
                className="w-full p-3 bg-[#221C18] border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-[#D0291C] h-24"
              />
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10">
            <button
              type="submit"
              className="w-full sm:w-auto bg-[#D0291C] hover:bg-[#b02217] text-white font-extrabold px-8 py-3.5 rounded-xl shadow-lg text-xs uppercase tracking-wider"
            >
              Confirm Reservation Details
            </button>

            <button
              type="button"
              onClick={handleWhatsAppReserve}
              className="w-full sm:w-auto bg-[#2E7D32] hover:bg-[#256629] text-white font-bold px-6 py-3.5 rounded-xl shadow-lg text-xs flex items-center justify-center gap-2 uppercase tracking-wider"
            >
              <MessageCircle className="w-4 h-4 fill-current text-white" />
              <span>Send Reservation to WhatsApp</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

