'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Coins,
  Copy,
  Check,
  ShieldCheck,
  Zap,
  Lock,
  ArrowRight,
  HelpCircle,
  Sparkles,
  Award,
  Globe,
  ChevronDown,
  Building2,
  ArrowLeftRight
} from 'lucide-react';
import { ACCEPTED_PAYMENT_MODES } from '@/lib/payment-config';

export default function HowToCryptoClient() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('contact@whiskeyeurope.org');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const faqs = [
    {
      q: 'How are payment details provided for USDT and other payment modes?',
      a: 'Payment details are provided upon new orders. When you select USDT, Bank Transfer, Wire Transfer, or PayPal at checkout and place your order, our European bonded cellar logistics system immediately reserves your bottles and provides your unique payment details and order reference directly on your confirmation screen and via email.',
    },
    {
      q: 'Which networks are supported for USDT transfers?',
      a: 'We accept Tether USD (USDT) on both TRC20 (Tron) and ERC20 (Ethereum) networks. The specific network address and QR code are supplied with your order confirmation upon checkout.',
    },
    {
      q: 'Where is Whiskey Europe located and where do you ship?',
      a: 'Our primary site location and bonded cellars are based in Europe. We sell and deliver worldwide to all locations across Europe, the Americas, Asia-Pacific, the Middle East, and beyond in insured, climate-controlled packaging.',
    },
    {
      q: 'What other payment modes are accepted beside USDT?',
      a: 'Alongside USDT, Whiskey Europe accepts Bank Transfer (SEPA / Direct European Bank Transfer), Wire Transfer (SWIFT International Wire), and PayPal. All payment details are provided upon new orders.',
    },
    {
      q: 'How do I submit proof of payment?',
      a: 'Once you execute your USDT transfer or bank/wire transfer, simply send your transaction hash (TXID) or transfer receipt to contact@whiskeyeurope.org referencing your Order Number for immediate packaging and dispatch.',
    },
    {
      q: 'Do I get extra loyalty rewards for paying with USDT?',
      a: 'Yes! All allocations paid with USDT receive an automatic bonus of +50 Cask Club reward points in addition to the standard 10 points per €1 spent.',
    },
  ];

  return (
    <div className="space-y-16 py-8">
      {/* Hero Header */}
      <section className="relative text-center space-y-6 max-w-4xl mx-auto px-4">
        <div className="inline-flex items-center gap-2 bg-amber-950/60 border border-amber-800/50 text-amber-400 text-xs font-semibold px-4 py-1.5 rounded-full shadow-inner">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>PAYMENT GUIDE • EUROPE TO ALL WORLDWIDE LOCATIONS</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-black leading-tight">
          How to Pay with <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700">USDT</span> &amp; Accepted Modes
        </h1>

        <p className="text-zinc-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Whiskey Europe accepts four streamlined modes of payment. Our primary location is Europe, and we sell &amp; ship to all locations worldwide with insured transit.
        </p>

        {/* Quick Highlights Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 max-w-3xl mx-auto text-left">
          <div className="bg-white border border-zinc-300 rounded-xl p-3.5 flex items-start gap-2.5 shadow-xs">
            <Zap className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-black">Instant USDT</div>
              <div className="text-[11px] text-zinc-500">TRC20 &amp; ERC20</div>
            </div>
          </div>
          <div className="bg-white border border-zinc-300 rounded-xl p-3.5 flex items-start gap-2.5 shadow-xs">
            <Lock className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-black">Confidential &amp; Secure</div>
              <div className="text-[11px] text-zinc-500">Provided upon order</div>
            </div>
          </div>
          <div className="bg-white border border-zinc-300 rounded-xl p-3.5 flex items-start gap-2.5 shadow-xs">
            <Award className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-black">+50 Cask Points</div>
              <div className="text-[11px] text-zinc-500">Bonus on USDT orders</div>
            </div>
          </div>
          <div className="bg-white border border-zinc-300 rounded-xl p-3.5 flex items-start gap-2.5 shadow-xs">
            <Globe className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-black">Europe to Worldwide</div>
              <div className="text-[11px] text-zinc-500">Insured global transit</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Accepted Payment Modes Grid */}
      <section className="max-w-4xl mx-auto px-4 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-serif font-black text-black">Accepted Modes of Payment</h2>
          <p className="text-xs text-zinc-600 max-w-md mx-auto">
            Payment details are provided upon new orders for exact allocation matching and vault security.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ACCEPTED_PAYMENT_MODES.map((mode) => (
            <div
              key={mode.id}
              className="bg-white border-2 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-zinc-100 border border-black flex items-center justify-center text-black">
                    {mode.id === 'bank_transfer' && <Building2 className="w-5 h-5" />}
                    {mode.id === 'wire_transfer' && <ArrowLeftRight className="w-5 h-5" />}
                    {mode.id === 'usdt' && <Coins className="w-5 h-5" />}
                    {mode.id === 'paypal' && <span className="font-bold text-sm font-mono">P</span>}
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-base text-black">{mode.name}</h3>
                    <span className="text-[11px] text-zinc-500 font-medium">{mode.subtitle}</span>
                  </div>
                </div>
                <span className="text-[10px] font-mono font-bold bg-amber-100 text-amber-900 border border-amber-300 px-2 py-0.5 rounded">
                  Upon Order
                </span>
              </div>

              <p className="text-xs text-zinc-700 leading-relaxed font-medium">
                {mode.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Step-by-Step Order & Payment Flow */}
      <section className="max-w-3xl mx-auto px-4">
        <div className="bg-zinc-50 border-2 border-black rounded-2xl p-6 sm:p-8 space-y-6 shadow-md">
          <div className="border-b border-zinc-200 pb-4">
            <h2 className="text-xl sm:text-2xl font-serif font-black text-black">
              How Checkout &amp; Payment Works
            </h2>
            <p className="text-xs text-zinc-600 mt-1">
              Streamlined 4-step allocation process for collectors worldwide.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3.5">
              <span className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                1
              </span>
              <div>
                <h4 className="font-bold text-sm text-black">Select Allocations &amp; Enter Shipping Location</h4>
                <p className="text-xs text-zinc-600 leading-relaxed mt-0.5">
                  Choose your rare whiskies, Japanese releases, or single casks and proceed to checkout. Select your delivery country (all European and worldwide locations accepted).
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                2
              </span>
              <div>
                <h4 className="font-bold text-sm text-black">Select Your Preferred Payment Mode</h4>
                <p className="text-xs text-zinc-600 leading-relaxed mt-0.5">
                  Choose Bank Transfer, Wire Transfer, USDT, or PayPal.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                3
              </span>
              <div>
                <h4 className="font-bold text-sm text-black">Receive Payment Details Upon Order Placement</h4>
                <p className="text-xs text-zinc-600 leading-relaxed mt-0.5">
                  Payment details are provided upon new orders. Your unique transfer coordinates, QR code (for USDT), and order reference are issued immediately on your screen and dispatched to your email.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                4
              </span>
              <div>
                <h4 className="font-bold text-sm text-black">Send Proof of Payment for Insured Courier Dispatch</h4>
                <p className="text-xs text-zinc-600 leading-relaxed mt-0.5">
                  Once your transfer is completed, reply to your confirmation email or write to{' '}
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="text-black underline font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    contact@whiskeyeurope.org
                    {copiedEmail ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  </button>{' '}
                  with your receipt or TXID for prompt vault sealing and priority courier dispatch.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-2 flex justify-center">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-black hover:bg-zinc-800 text-white font-black text-xs px-6 py-3 rounded-full shadow-lg transition-all uppercase tracking-wider border border-black cursor-pointer"
            >
              <span>Explore Rare Allocations in Shop</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </Link>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="max-w-3xl mx-auto px-4 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-serif font-black text-black">Frequently Asked Questions</h2>
          <p className="text-xs text-zinc-600">
            Answers regarding payment modes, European cellars, and worldwide deliveries.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = activeFaq === index;
            return (
              <div
                key={index}
                className="bg-white border-2 border-black rounded-xl overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setActiveFaq(isOpen ? null : index)}
                  className="w-full p-4 text-left flex items-center justify-between font-bold text-sm text-black cursor-pointer hover:bg-zinc-50 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-black transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 text-xs text-zinc-700 leading-relaxed font-medium border-t border-zinc-200 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
