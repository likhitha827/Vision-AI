import React, { useState } from 'react';
import { 
  X, 
  Check, 
  Sparkles, 
  ShieldCheck, 
  CreditCard, 
  KeyRound, 
  Copy, 
  CheckCircle2, 
  Zap 
} from 'lucide-react';
import { PricingPlan } from '../types';
import { soundEffects } from '../utils/audioSynth';
import confetti from 'canvas-confetti';

interface CheckoutModalProps {
  plan: PricingPlan | null;
  isAnnual: boolean;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ plan, isAnnual, onClose }) => {
  const [completed, setCompleted] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  if (!plan) return null;

  const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;
  const billingCycle = isAnnual ? 'billed annually ($' + price * 12 + '/yr)' : 'billed monthly';

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;

    // Generate random realistic API key
    const generated = `vai_live_${Math.random().toString(36).substring(2, 10)}_${Math.random().toString(36).substring(2, 10)}`;
    setApiKey(generated);
    setCompleted(true);
    soundEffects.playSuccess();

    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#3b82f6', '#6366f1', '#10b981'],
    });
  };

  const copyApiKey = () => {
    navigator.clipboard.writeText(apiKey);
    setCopiedKey(true);
    soundEffects.playHover();
    setTimeout(() => setCopiedKey(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl overflow-hidden p-6 sm:p-8 space-y-6">
        {/* Close Button */}
        <button
          id="checkout-modal-close"
          onClick={() => {
            soundEffects.playHover();
            onClose();
          }}
          className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!completed ? (
          <>
            {/* Header */}
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Instant Provisioning</span>
              </div>
              <h3 className="text-2xl font-bold text-white">Activate {plan.name}</h3>
              <p className="text-xs text-slate-400">
                Setup your API credentials and activate {plan.quota} with sub-45ms routing.
              </p>
            </div>

            {/* Plan Summary Card */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-sm font-bold text-slate-200 block">{plan.name}</span>
                <span className="text-xs text-slate-400">{billingCycle}</span>
              </div>
              <div className="text-right font-mono">
                <span className="text-2xl font-bold text-blue-400">${price}</span>
                <span className="text-xs text-slate-400">/mo</span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleCheckout} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-300">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Morgan"
                  className="w-full px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500 font-sans"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-300">Work Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full px-3.5 py-2 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-blue-500 font-sans"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>Activate & Generate API Key</span>
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="space-y-5 text-center">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white">Your API Key is Ready!</h3>
              <p className="text-xs text-slate-400">
                Your workspace is active on the {plan.name} cluster. Store your key securely.
              </p>
            </div>

            {/* Generated Key Card */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-left space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Secret API Key</span>
                <span className="text-emerald-400 font-mono text-[11px]">Production Key</span>
              </div>
              <div className="flex items-center justify-between gap-2 p-2 rounded bg-slate-900 border border-slate-800 font-mono text-xs text-slate-200">
                <span className="truncate">{apiKey}</span>
                <button
                  onClick={copyApiKey}
                  className="px-2.5 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-sans flex items-center gap-1 cursor-pointer"
                >
                  {copiedKey ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedKey ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <button
              onClick={() => {
                soundEffects.playHover();
                onClose();
              }}
              className="w-full py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer transition-colors"
            >
              Done & Return to App
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
