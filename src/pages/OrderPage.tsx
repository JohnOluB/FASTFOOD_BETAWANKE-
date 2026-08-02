import React, { useState } from 'react';
import { ShoppingBag, Trash2, Plus, Minus, Truck, Phone, MapPin, CheckCircle2, ArrowRight, MessageCircle, AlertCircle, Store, X } from 'lucide-react';
import { CartItem, DeliveryZone } from '../types';
import { OSOGBO_DELIVERY_ZONES } from '../data/menu';
import { formatPrice } from '../components/CurrencyToggle';
import { isValidNigerianPhone } from '../utils/validation';

interface OrderPageProps {
  cart: CartItem[];
  currency: 'NGN' | 'USD';
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
  setActiveTab: (tab: string) => void;
}

export const OrderPage: React.FC<OrderPageProps> = ({
  cart,
  currency,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  setActiveTab,
}) => {
  const [fulfillment, setFulfillment] = useState<'delivery' | 'pickup'>('delivery');
  const [selectedZone, setSelectedZone] = useState<DeliveryZone>(OSOGBO_DELIVERY_ZONES[0]);
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'POS/Transfer on Delivery' | 'Cash on Delivery'>('POS/Transfer on Delivery');
  
  const [validationError, setValidationError] = useState<string | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const subtotalNgn = cart.reduce((acc, curr) => acc + curr.item.priceNgn * curr.quantity, 0);
  const deliveryFeeNgn = fulfillment === 'delivery' ? (cart.length > 0 ? selectedZone.feeNgn : 0) : 0;
  const totalNgn = subtotalNgn + deliveryFeeNgn;

  // Build formatted WhatsApp Checkout string according to requirements
  const buildWhatsAppMessage = () => {
    let msg = `New order from ${customerName}:\n`;
    cart.forEach((c) => {
      const swallowStr = c.selectedSwallow ? ` (${c.selectedSwallow})` : '';
      const lineTotal = (c.item.priceNgn * c.quantity).toLocaleString('en-NG');
      msg += `- ${c.quantity}x ${c.item.name}${swallowStr} — ₦${lineTotal}\n`;
    });
    msg += `Total: ₦${totalNgn.toLocaleString('en-NG')}\n`;
    if (fulfillment === 'delivery') {
      msg += `Delivery/Pickup: Delivery (${selectedZone.name.split('(')[0].trim()})\n`;
      msg += `Address: ${deliveryAddress}\n`;
    } else {
      msg += `Delivery/Pickup: Pickup at Restaurant (Ofatedo Road, along Ebunoluwa School Road, Osogbo)\n`;
    }
    msg += `Phone: ${customerPhone}\n`;
    msg += `Payment: ${paymentMethod}\n`;
    if (orderNotes) {
      msg += `Notes: ${orderNotes}\n`;
    }
    msg += `\nPlease confirm my order! Chop Beta Food! 🇳🇬`;

    return msg;
  };

  const handleCheckoutWhatsApp = () => {
    setValidationError(null);

    if (!customerName.trim()) {
      setValidationError('Please enter your full name before placing your order.');
      return;
    }

    if (!customerPhone.trim() || !isValidNigerianPhone(customerPhone)) {
      setValidationError('Please enter a valid Nigerian phone number (e.g. 0906 968 7025 or 0813 456 7890).');
      return;
    }

    if (fulfillment === 'delivery' && !deliveryAddress.trim()) {
      setValidationError('Please enter your full street address or landmark for Osogbo delivery.');
      return;
    }

    const waText = buildWhatsAppMessage();
    const encoded = encodeURIComponent(waText);
    const url = `https://wa.me/2349069687025?text=${encoded}`;
    window.open(url, '_blank');
    setShowConfirmModal(true);
  };

  const handleConfirmClearCart = () => {
    onClearCart();
    setShowConfirmModal(false);
    setCustomerName('');
    setCustomerPhone('');
    setDeliveryAddress('');
    setOrderNotes('');
    setActiveTab('home');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Title */}
      <div className="bg-[#221C18] text-white p-6 sm:p-8 rounded-3xl border border-[#E66A1F]/30 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2">
            <ShoppingBag className="w-7 h-7 text-[#F3A723]" />
            <span>Your Order & WhatsApp Checkout</span>
          </h1>
          <p className="text-xs sm:text-sm text-gray-300 pt-1">
            Review your dishes, select Pickup or Delivery in Osogbo, and tap to hand off your order to WhatsApp!
          </p>
        </div>

        {cart.length > 0 && (
          <button
            onClick={onClearCart}
            className="text-xs text-[#D0291C] hover:text-white hover:bg-[#D0291C] px-3.5 py-2 rounded-xl border border-[#D0291C] transition-colors font-bold shrink-0"
          >
            Clear Cart
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        /* Empty Cart State */
        <div className="bg-[#1a1512] rounded-3xl p-12 text-center border border-white/10 shadow-xl space-y-4 max-w-xl mx-auto text-white">
          <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto text-gray-400">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold text-white">Your cart is currently empty</h3>
          <p className="text-xs text-gray-300 leading-relaxed">
            Hungry for hot Amala Abula, Ogunfe goat meat, or Firewood Jollof? Explore our menu and add your favorite dishes!
          </p>
          <button
            onClick={() => setActiveTab('menu')}
            className="bg-[#D0291C] hover:bg-[#b02217] text-white font-extrabold px-6 py-3.5 rounded-xl shadow-md text-xs inline-flex items-center gap-2 uppercase tracking-wider"
          >
            <span>Browse Full Menu</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        /* Main Cart & Checkout Layout */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-[#1a1512] rounded-2xl p-4 sm:p-6 border border-white/10 shadow-xl space-y-4 text-white">
              <h2 className="font-extrabold text-white text-base border-b border-white/10 pb-3 flex items-center justify-between">
                <span>Ordered Dishes ({cart.reduce((a, b) => a + b.quantity, 0)} items)</span>
                <span className="text-xs text-[#2E7D32] font-bold">Freshly Prepared</span>
              </h2>

              <div className="divide-y divide-white/10 space-y-3">
                {cart.map((c, index) => (
                  <div key={index} className="pt-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={c.item.image}
                        alt={c.item.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-xl object-cover border border-white/10 shadow-sm"
                      />
                      <div>
                        <h4 className="font-bold text-white text-sm">{c.item.name}</h4>
                        {c.selectedSwallow && (
                          <span className="text-xs bg-[#E66A1F]/20 text-[#F3A723] px-2 py-0.5 rounded font-semibold inline-block my-0.5 border border-[#E66A1F]/30">
                            Swallow: {c.selectedSwallow}
                          </span>
                        )}
                        <p className="text-xs text-[#F3A723] font-serif italic font-bold">
                          {formatPrice(c.item.priceNgn, currency)} each
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4">
                      {/* Quantity Stepper */}
                      <div className="flex items-center bg-[#221C18] rounded-lg p-1 border border-white/10">
                        <button
                          onClick={() => onUpdateQuantity(index, c.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center rounded bg-white/10 text-white font-bold hover:bg-white/20"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-bold text-white">{c.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(index, c.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center rounded bg-white/10 text-white font-bold hover:bg-white/20"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Line Total Price */}
                      <span className="font-extrabold text-sm text-[#F3A723] font-serif italic w-24 text-right">
                        {formatPrice(c.item.priceNgn * c.quantity, currency)}
                      </span>

                      {/* Remove Button */}
                      <button
                        onClick={() => onRemoveItem(index)}
                        className="p-1.5 text-gray-400 hover:text-[#D0291C] transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Customer Details & Fulfillment Choice */}
            <div className="bg-[#1a1512] rounded-2xl p-4 sm:p-6 border border-white/10 shadow-xl space-y-4 text-white">
              <h3 className="font-extrabold text-white text-base border-b border-white/10 pb-3 flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#2E7D32]" />
                <span>Customer Info & Order Hand-off</span>
              </h3>

              {validationError && (
                <div className="bg-[#D0291C]/20 border border-[#D0291C]/50 text-white p-3.5 rounded-xl text-xs font-bold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-[#D0291C] shrink-0" />
                  <span>{validationError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="font-bold text-gray-300 block mb-1">Your Full Name: *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Segun Adebayo"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full p-2.5 bg-[#221C18] border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-[#D0291C]"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-300 block mb-1">WhatsApp Phone Number: *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 0906 968 7025"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full p-2.5 bg-[#221C18] border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-[#D0291C]"
                  />
                </div>

                {/* Pickup vs Delivery Toggle */}
                <div className="sm:col-span-2 space-y-2">
                  <label className="font-bold text-gray-300 block">Fulfillment Method:</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setFulfillment('delivery')}
                      className={`p-3 rounded-xl border text-left font-bold text-xs flex items-center gap-2 transition-all ${
                        fulfillment === 'delivery'
                          ? 'border-[#D0291C] bg-[#D0291C]/20 text-white shadow'
                          : 'border-white/10 bg-[#221C18] text-gray-400 hover:text-white'
                      }`}
                    >
                      <Truck className="w-4 h-4 text-[#2E7D32]" />
                      <span>🚚 Delivery in Osogbo</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setFulfillment('pickup')}
                      className={`p-3 rounded-xl border text-left font-bold text-xs flex items-center gap-2 transition-all ${
                        fulfillment === 'pickup'
                          ? 'border-[#D0291C] bg-[#D0291C]/20 text-white shadow'
                          : 'border-white/10 bg-[#221C18] text-gray-400 hover:text-white'
                      }`}
                    >
                      <Store className="w-4 h-4 text-[#F3A723]" />
                      <span>🏃 Pickup at Restaurant (Free)</span>
                    </button>
                  </div>
                </div>

                {/* Conditional Fields based on Fulfillment */}
                {fulfillment === 'delivery' ? (
                  <>
                    <div className="sm:col-span-2">
                      <label className="font-bold text-gray-300 block mb-1">Select Delivery Zone:</label>
                      <select
                        value={selectedZone.name}
                        onChange={(e) => {
                          const zone = OSOGBO_DELIVERY_ZONES.find((z) => z.name === e.target.value);
                          if (zone) setSelectedZone(zone);
                        }}
                        className="w-full p-2.5 bg-[#221C18] border border-white/10 rounded-xl font-bold text-xs text-white focus:ring-2 focus:ring-[#D0291C]"
                      >
                        {OSOGBO_DELIVERY_ZONES.map((zone) => (
                          <option key={zone.name} value={zone.name} className="bg-[#221C18] text-white">
                            {zone.name} — ₦{zone.feeNgn} ({zone.estTime})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="font-bold text-gray-300 block mb-1">Full Street Address / Landmark: *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. House 12, Along Ebunoluwa School Road, Osogbo Ofatedo"
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        className="w-full p-2.5 bg-[#221C18] border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-[#D0291C]"
                      />
                    </div>
                  </>
                ) : (
                  <div className="sm:col-span-2 bg-[#221C18] p-3 rounded-xl border border-white/10 text-xs text-gray-300 space-y-1">
                    <p className="font-bold text-white flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-[#F3A723]" />
                      Pickup Address:
                    </p>
                    <p className="text-gray-300">
                      Ofatedo Road, along ebunoluwa school road Osogbo Ofatedo, Osogbo 232111, Osun State.
                    </p>
                    <p className="text-[11px] text-[#F3A723] italic font-semibold pt-1">
                      No delivery fee applied. Your order will be prepared fresh for self-pickup!
                    </p>
                  </div>
                )}

                <div className="sm:col-span-2">
                  <label className="font-bold text-gray-300 block mb-1">Special Instructions (Optional):</label>
                  <textarea
                    placeholder="e.g. Extra Ewedu soup, light pepper on Turkey wing, extra plantain..."
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    className="w-full p-2.5 bg-[#221C18] border border-white/10 rounded-xl text-white focus:ring-2 focus:ring-[#D0291C] h-20"
                  />
                </div>

                <div className="sm:col-span-2 pt-2">
                  <label className="font-bold text-gray-300 block mb-2">Preferred Payment Option:</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('POS/Transfer on Delivery')}
                      className={`p-3 rounded-xl border text-left font-bold text-xs transition-all ${
                        paymentMethod === 'POS/Transfer on Delivery'
                          ? 'border-[#D0291C] bg-[#D0291C]/20 text-white'
                          : 'border-white/10 bg-[#221C18] text-gray-300'
                      }`}
                    >
                      💳 POS / Bank Transfer
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('Cash on Delivery')}
                      className={`p-3 rounded-xl border text-left font-bold text-xs transition-all ${
                        paymentMethod === 'Cash on Delivery'
                          ? 'border-[#D0291C] bg-[#D0291C]/20 text-white'
                          : 'border-white/10 bg-[#221C18] text-gray-300'
                      }`}
                    >
                      💵 Cash on Pickup/Delivery
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bill Summary & WhatsApp Handoff Box */}
          <div className="space-y-4">
            <div className="bg-[#221C18] text-white rounded-3xl p-6 border border-[#E66A1F]/30 shadow-2xl space-y-6 sticky top-24">
              <h3 className="font-extrabold text-lg text-white border-b border-white/10 pb-3 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#F3A723]" />
                <span>Running Total</span>
              </h3>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between text-gray-300">
                  <span>Subtotal:</span>
                  <span className="font-bold text-white">{formatPrice(subtotalNgn, currency)}</span>
                </div>

                <div className="flex justify-between text-gray-300">
                  <span>Delivery ({fulfillment === 'delivery' ? selectedZone.name.split('(')[0].trim() : 'Pickup'}):</span>
                  <span className="font-bold text-white">
                    {fulfillment === 'delivery' ? formatPrice(deliveryFeeNgn, currency) : 'FREE (₦0)'}
                  </span>
                </div>

                {fulfillment === 'delivery' && (
                  <div className="flex justify-between text-gray-400 text-[11px]">
                    <span>Est. Delivery Time:</span>
                    <span className="text-[#F3A723] font-bold">{selectedZone.estTime}</span>
                  </div>
                )}

                <div className="border-t border-white/10 pt-3 flex justify-between items-center text-sm font-black">
                  <span className="text-white">Total Amount:</span>
                  <span className="text-[#F3A723] text-xl font-serif italic">{formatPrice(totalNgn, currency)}</span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  onClick={handleCheckoutWhatsApp}
                  className="w-full bg-[#2E7D32] hover:bg-[#256629] text-white font-extrabold py-3.5 px-4 rounded-xl shadow-xl flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02] active:scale-95 text-xs uppercase tracking-wider"
                >
                  <MessageCircle className="w-5 h-5 fill-current text-white" />
                  <span>Send Order via WhatsApp</span>
                </button>
                <p className="text-[10px] text-gray-400 text-center">
                  Handoffs formatted message to WhatsApp (0906 968 7025) for manual confirmation.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Post-Checkout Confirmation Dialog */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#1a1512] border border-[#2E7D32] rounded-3xl p-6 sm:p-8 max-w-md w-full text-center space-y-6 shadow-2xl relative text-white">
            <div className="w-16 h-16 bg-[#2E7D32]/20 rounded-full flex items-center justify-center mx-auto text-[#2E7D32] border border-[#2E7D32]/40">
              <CheckCircle2 className="w-10 h-10 text-[#2E7D32]" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-extrabold text-white">
                Did you send your order on WhatsApp?
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                We opened WhatsApp with your formatted order details. Once you click "Send" in WhatsApp, our kitchen receives your order instantly!
              </p>
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <button
                onClick={handleConfirmClearCart}
                className="w-full bg-[#2E7D32] hover:bg-[#256629] text-white font-extrabold py-3 rounded-xl text-xs uppercase tracking-wider shadow-md"
              >
                Yes, clear my cart
              </button>
              <button
                onClick={() => setShowConfirmModal(false)}
                className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-3 rounded-xl text-xs"
              >
                Keep my cart items
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

