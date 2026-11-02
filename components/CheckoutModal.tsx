'use client';

import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Building2,
  Coins,
  ArrowLeftRight,
  Check,
  AlertCircle,
  Globe,
  Clock,
  Sparkles,
  Mail
} from 'lucide-react';
import { useCart, SHIPPING_COUNTRIES, CountryShipping } from '@/lib/cart-context';
import { sendOrderConfirmationAction } from '@/app/actions/send-email';
import { ACCEPTED_PAYMENT_MODES, PaymentMethodConfig } from '@/lib/payment-config';

interface PaymentMethodOption {
  id: 'bank_transfer' | 'wire_transfer' | 'usdt' | 'paypal';
  name: string;
  icon: React.ReactNode;
  subtitle: string;
  description: string;
}

const PAYMENT_METHODS: PaymentMethodOption[] = [
  {
    id: 'bank_transfer',
    name: 'Bank Transfer',
    icon: <Building2 className="w-4 h-4 text-amber-500" />,
    subtitle: 'SEPA & Direct Bank Transfer',
    description: 'Direct bank account transfer details (Account Name, IBAN, and unique payment reference) are provided upon placing your new order and dispatched to your email.',
  },
  {
    id: 'wire_transfer',
    name: 'Wire Transfer',
    icon: <ArrowLeftRight className="w-4 h-4 text-amber-500" />,
    subtitle: 'SWIFT International Wire',
    description: 'International SWIFT wire transfer coordinates (Beneficiary Bank, SWIFT/BIC Code, and routing instructions) are provided upon order submission.',
  },
  {
    id: 'usdt',
    name: 'USDT',
    icon: <Coins className="w-4 h-4 text-amber-500" />,
    subtitle: 'Tether USDT (TRC20 / ERC20)',
    description: 'A verified USDT deposit address and network QR code are generated and provided upon placing your new order for discrete, instantaneous settlement.',
  },
  {
    id: 'paypal',
    name: 'PayPal',
    icon: <span className="font-bold text-amber-500 text-xs font-mono">P</span>,
    subtitle: 'PayPal Transfer & Invoice',
    description: 'Personalized PayPal payment details and secure transfer invoice instructions are provided upon order submission and sent to your email.',
  },
];

export default function CheckoutModal() {
  const {
    cart,
    subtotal,
    selectedCountry,
    setSelectedCountry,
    shippingMethod,
    couponDiscount,
    appliedCoupon,
    clearCart,
    isCheckoutOpen,
    setIsCheckoutOpen,
    earnPoints,
  } = useCart();

  const [step, setStep] = useState<'info' | 'payment' | 'confirmed'>('info');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: 'bank_transfer' as 'bank_transfer' | 'wire_transfer' | 'usdt' | 'paypal',
    ageConfirmed: true,
  });

  const [orderNum, setOrderNum] = useState('');

  if (!isCheckoutOpen) return null;

  const discountAmount = subtotal * couponDiscount;
  const isFreeShipping = subtotal >= selectedCountry.freeShippingThreshold;
  const shippingCost = isFreeShipping
    ? 0
    : shippingMethod === 'express'
    ? selectedCountry.expressCost
    : selectedCountry.standardCost;

  const grandTotal = Math.max(0, subtotal - discountAmount + shippingCost);

  const selectedPaymentInfo = PAYMENT_METHODS.find((p) => p.id === formData.paymentMethod) || PAYMENT_METHODS[0];

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 'info') {
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.address) {
        alert('Please complete all required fields.');
        return;
      }
      setStep('payment');
    } else if (step === 'payment') {
      handleSubmitOrder();
    }
  };

  const handleSubmitOrder = async () => {
    setIsSubmitting(true);
    const generatedOrderNum = `EU-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNum(generatedOrderNum);

    // Call server action to send order confirmation email to customer & cellar admin desk
    try {
      await sendOrderConfirmationAction({
        orderId: generatedOrderNum,
        customerName: `${formData.firstName} ${formData.lastName}`.trim(),
        customerEmail: formData.email,
        items: cart.map((i) => ({ name: i.whiskey.name, quantity: i.quantity, price: i.whiskey.price })),
        total: grandTotal,
        subtotal,
        discount: discountAmount,
        voucherCode: appliedCoupon || undefined,
        shippingCost,
        country: selectedCountry.name,
        address: formData.address,
        city: formData.city,
        postalCode: formData.postalCode,
        phone: formData.phone || undefined,
        paymentMethod: selectedPaymentInfo.name,
      });
    } catch (err) {
      console.error('Order email dispatch error:', err);
    }

    // Earn Cask Club points (10 pts per €1)
    const earned = Math.round(grandTotal * 10);
    earnPoints(earned);

    setIsSubmitting(false);
    setStep('confirmed');
    clearCart();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white border-2 border-black rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative text-black my-8">
        
        {/* Close Button */}
        <button
          onClick={() => setIsCheckoutOpen(false)}
          className="absolute top-4 right-4 text-zinc-500 hover:text-black p-2 rounded-full hover:bg-zinc-100 cursor-pointer transition-colors"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 border-b-2 border-black pb-4 mb-6">
          <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-700 bg-amber-100 px-2 py-0.5 rounded border border-amber-300">
                Primary Location: Europe Cellars
              </span>
              <span className="text-[10px] font-mono text-zinc-500">
                Worldwide Insured Delivery
              </span>
            </div>
            <h2 className="font-serif font-black text-xl sm:text-2xl text-black">
              {step === 'confirmed' ? 'Order Confirmed & Allocation Reserved' : 'Bonded Cellar Checkout'}
            </h2>
            <p className="text-xs text-zinc-600">
              Dispatched from Europe in climate-controlled packaging to {selectedCountry.flag} {selectedCountry.name}
            </p>
          </div>
        </div>

        {/* Step: Order Confirmed */}
        {step === 'confirmed' ? (
          <div className="text-center py-6 space-y-6">
            <div className="w-16 h-16 bg-emerald-100 border-2 border-emerald-600 rounded-full flex items-center justify-center mx-auto text-emerald-700 shadow-lg">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-300">
                Allocation Reserved • Order #{orderNum}
              </span>
              <h3 className="font-serif text-2xl font-black text-black">
                Thank you for your order, {formData.firstName}!
              </h3>
              <p className="text-sm text-zinc-700 max-w-lg mx-auto leading-relaxed">
                Your selected bottles have been reserved in our European bonded vaults. Official <strong className="text-black font-bold">{selectedPaymentInfo.name}</strong> payment details and transfer instructions have been provided and dispatched to <strong className="text-black underline">{formData.email}</strong>.
              </p>
            </div>

            {/* Payment Details Provided Notice Box */}
            <div className="bg-amber-50/80 border-2 border-amber-600/60 p-4 rounded-xl text-left max-w-md mx-auto space-y-2 shadow-xs">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-xs uppercase tracking-wider">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Payment Details & Next Step:</span>
              </div>
              <p className="text-xs text-amber-950 leading-relaxed font-medium">
                Payment details are provided upon new orders. Please check your inbox at <strong className="text-black">{formData.email}</strong> for your personalized {selectedPaymentInfo.name} coordinates and order reference <strong className="font-mono">#{orderNum}</strong>.
              </p>
              <p className="text-[11px] text-amber-900/90 font-medium pt-1 border-t border-amber-300">
                Provide a receipt or transfer proof to <a href="mailto:contact@whiskeyeurope.org" className="font-bold underline text-black">contact@whiskeyeurope.org</a> upon completing payment for immediate insulated dispatch.
              </p>
            </div>

            <div className="bg-zinc-50 border border-black/20 p-4 rounded-xl text-xs text-zinc-700 max-w-sm mx-auto space-y-2">
              <div className="flex items-center justify-between">
                <span>Earned Cask Club Rewards</span>
                <span className="text-black font-black">+{Math.round(grandTotal * 10)} PTS</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Destination Transit ({selectedCountry.name})</span>
                <span className="text-black font-bold">{selectedCountry.estimatedDays}</span>
              </div>
            </div>

            <button
              onClick={() => setIsCheckoutOpen(false)}
              className="bg-black hover:bg-zinc-800 text-white font-black text-xs px-8 py-3 rounded-full shadow-lg uppercase tracking-wider cursor-pointer border border-black"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <form onSubmit={handleNextStep} className="space-y-6">
            
            {/* Steps Indicator */}
            <div className="flex items-center justify-between text-xs border-b border-zinc-200 pb-3">
              <span className={`font-bold flex items-center gap-1.5 ${step === 'info' ? 'text-black' : 'text-zinc-400'}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 'info' ? 'bg-black text-white' : 'bg-zinc-200 text-zinc-600'}`}>1</span>
                <span>Delivery &amp; Location</span>
              </span>
              <span className={`font-bold flex items-center gap-1.5 ${step === 'payment' ? 'text-black' : 'text-zinc-400'}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 'payment' ? 'bg-black text-white' : 'bg-zinc-200 text-zinc-600'}`}>2</span>
                <span>Payment Mode &amp; Review</span>
              </span>
            </div>

            {step === 'info' && (
              <div className="space-y-4">
                {/* Destination Country Selector (Europe Primary + Worldwide) */}
                <div className="bg-zinc-50 p-3.5 rounded-xl border border-zinc-300 space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-bold text-black uppercase tracking-wider">
                      Destination Country / Location *
                    </label>
                    <span className="text-[11px] font-mono text-zinc-500 flex items-center gap-1">
                      <Globe className="w-3.5 h-3.5" /> Europe Cellars Dispatch to All Locations
                    </span>
                  </div>
                  <select
                    value={selectedCountry.code}
                    onChange={(e) => {
                      const found = SHIPPING_COUNTRIES.find((c) => c.code === e.target.value);
                      if (found) setSelectedCountry(found);
                    }}
                    className="w-full bg-white border-2 border-black rounded-lg p-2.5 text-xs text-black font-semibold focus:outline-none cursor-pointer"
                  >
                    <optgroup label="Europe (Primary Bonded Vaults)">
                      {SHIPPING_COUNTRIES.filter((c) => c.region === 'Europe (Primary)').map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.flag} {c.name} — Est. {c.estimatedDays} ({c.standardCost === 0 ? 'Free' : `€${c.standardCost.toFixed(2)}`})
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Worldwide Insured Transit (All Locations)">
                      {SHIPPING_COUNTRIES.filter((c) => c.region === 'Worldwide').map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.flag} {c.name} — Est. {c.estimatedDays} (€{c.standardCost.toFixed(2)})
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">First Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      placeholder="Alexander"
                      className="w-full bg-white border border-black rounded-lg p-2.5 text-xs text-black focus:outline-none focus:ring-1 focus:ring-black"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">Last Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      placeholder="Müller"
                      className="w-full bg-white border border-black rounded-lg p-2.5 text-xs text-black focus:outline-none focus:ring-1 focus:ring-black"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">Email Address * (For Payment Details &amp; Tracking)</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. user@domain.com"
                      className="w-full bg-white border border-black rounded-lg p-2.5 text-xs text-black focus:outline-none focus:ring-1 focus:ring-black"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">Phone Number (Optional / Courier SMS)</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+49 170 1234567"
                      className="w-full bg-white border border-black rounded-lg p-2.5 text-xs text-black focus:outline-none focus:ring-1 focus:ring-black"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">Street Address *</label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Street name and house/apartment number"
                    className="w-full bg-white border border-black rounded-lg p-2.5 text-xs text-black focus:outline-none focus:ring-1 focus:ring-black"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">City *</label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="City or Town"
                      className="w-full bg-white border border-black rounded-lg p-2.5 text-xs text-black focus:outline-none focus:ring-1 focus:ring-black"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 mb-1">Postal Code *</label>
                    <input
                      type="text"
                      required
                      value={formData.postalCode}
                      onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                      placeholder="Postal / ZIP Code"
                      className="w-full bg-white border border-black rounded-lg p-2.5 text-xs text-black focus:outline-none focus:ring-1 focus:ring-black"
                    />
                  </div>
                </div>

                {/* Legal Age Verification Check */}
                <div className="bg-zinc-50 p-3 rounded-lg border border-black/20 flex items-start gap-2 text-xs text-zinc-700">
                  <input
                    type="checkbox"
                    id="checkout-age-check"
                    required
                    checked={formData.ageConfirmed}
                    onChange={(e) => setFormData({ ...formData, ageConfirmed: e.target.checked })}
                    className="mt-0.5 rounded border-zinc-400 text-black focus:ring-black accent-black cursor-pointer"
                  />
                  <label htmlFor="checkout-age-check" className="cursor-pointer">
                    <strong className="text-black">Compliance Verification:</strong> I confirm that I am of legal drinking age (18+ in Europe and eligible under local laws) to purchase rare spirits in {selectedCountry.name}.
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-black hover:bg-zinc-800 text-white font-black text-xs py-3.5 rounded-full shadow-lg uppercase tracking-wider cursor-pointer border border-black transition-all"
                >
                  Continue to Payment Mode (€{grandTotal.toFixed(2)})
                </button>
              </div>
            )}

            {step === 'payment' && (
              <div className="space-y-5">
                
                {/* Order Summary Recap */}
                <div className="bg-zinc-50 p-4 rounded-xl border border-zinc-300 text-xs space-y-2">
                  <div className="flex justify-between font-bold text-black border-b border-zinc-200 pb-2">
                    <span>Order Summary</span>
                    <span>{cart.reduce((a, b) => a + b.quantity, 0)} Bottles</span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span>Subtotal</span>
                    <span>€{subtotal.toFixed(2)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-bold">
                      <span>Discount ({appliedCoupon})</span>
                      <span>-€{discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-zinc-600">
                    <span>Insured Dispatch to {selectedCountry.flag} {selectedCountry.name}</span>
                    <span>{isFreeShipping ? 'FREE' : `€${shippingCost.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-sm font-black text-black pt-2 border-t border-zinc-300">
                    <span>Grand Total</span>
                    <span>€{grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                {/* Payment Method Selector (Only Bank Transfer, Wire Transfer, USDT, PayPal) */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-bold text-black uppercase tracking-wider">
                      Select Mode of Payment
                    </label>
                    <span className="text-[10px] text-zinc-500 font-mono flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-black" /> Details Provided Upon Order
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {PAYMENT_METHODS.map((pm) => {
                      const isSelected = formData.paymentMethod === pm.id;
                      return (
                        <button
                          key={pm.id}
                          type="button"
                          onClick={() => setFormData({ ...formData, paymentMethod: pm.id })}
                          className={`p-3.5 rounded-xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between min-h-[82px] relative ${
                            isSelected
                              ? 'bg-amber-50/70 border-black shadow-md ring-2 ring-black'
                              : 'bg-white border-zinc-300 text-zinc-700 hover:border-black hover:bg-zinc-50'
                          }`}
                        >
                          <div className="flex items-center justify-between w-full">
                            <div className="flex items-center gap-2">
                              {pm.icon}
                              <span className="font-bold text-xs text-black">{pm.name}</span>
                            </div>
                            {isSelected && (
                              <div className="w-4 h-4 rounded-full bg-black text-white flex items-center justify-center shrink-0">
                                <Check className="w-2.5 h-2.5 stroke-[3]" />
                              </div>
                            )}
                          </div>
                          <span className="text-[10px] text-zinc-500 truncate mt-1">{pm.subtitle}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Payment Details Policy Box */}
                  <div className="p-4 bg-zinc-50 border-2 border-black rounded-xl text-xs space-y-3 shadow-xs">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {selectedPaymentInfo.icon}
                        <span className="font-black text-sm text-black">{selectedPaymentInfo.name}</span>
                      </div>
                      <span className="text-[10px] font-mono font-bold bg-black text-white px-2 py-0.5 rounded uppercase">
                        Provided Upon Order
                      </span>
                    </div>

                    <p className="text-xs text-zinc-700 leading-relaxed font-medium">
                      {selectedPaymentInfo.description}
                    </p>

                    <div className="bg-amber-50 border border-amber-300 rounded-lg p-3 text-[11px] text-amber-950 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-black font-bold block mb-0.5">Payment Details Notice:</strong>
                        Payment details are provided upon new orders. Once your order is submitted, our European bonded cellar logistics desk will issue your official {selectedPaymentInfo.name} coordinates and unique payment reference to your email (<span className="font-semibold text-black">{formData.email}</span>).
                      </div>
                    </div>

                    <p className="text-[11px] text-zinc-500 italic">
                      * Please provide a receipt of your payment after a successful transfer to confirm priority bonded packaging.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep('info')}
                    className="w-1/3 bg-zinc-100 hover:bg-zinc-200 text-black font-bold text-xs py-3.5 rounded-full border border-black cursor-pointer transition-colors uppercase tracking-wider"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-2/3 bg-black hover:bg-zinc-800 text-white font-black text-xs py-3.5 rounded-full shadow-lg cursor-pointer transition-all border border-black uppercase tracking-wider"
                  >
                    {isSubmitting ? 'Reserving Bonded Bottles...' : `Confirm Order (€${grandTotal.toFixed(2)})`}
                  </button>
                </div>

              </div>
            )}

          </form>
        )}

      </div>
    </div>
  );
}
