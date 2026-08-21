import React, { useState } from 'react';
import { 
  CreditCard, 
  Check, 
  Sparkles, 
  Zap, 
  ShieldCheck, 
  HelpCircle, 
  ArrowRight, 
  Cpu,
  Headphones,
  Volume2
} from 'lucide-react';
import { PRICING_PLANS } from '../../data/mockData';
import { PricingPlan } from '../../types';
import { soundEffects } from '../../utils/audioSynth';
import { voiceEngine } from '../../utils/voiceEngine';
import { SCREEN_NARRATIONS } from '../../data/screenNarrations';

interface PricingScreenProps {
  onSelectPlan: (plan: PricingPlan, isAnnual: boolean) => void;
}

export const PricingScreen: React.FC<PricingScreenProps> = ({ onSelectPlan }) => {
  const [isAnnual, setIsAnnual] = useState(false);

  const handleNarratePricing = () => {
    soundEffects.playSelect();
    const narration = SCREEN_NARRATIONS.pricing;
    const fullText = `${narration.title}. ${narration.summary} ${narration.keySections.join(' ')} ${narration.interactiveHints}`;
    voiceEngine.speak(fullText);
  };

  const handleBillingToggle = (annual: boolean) => {
    soundEffects.playHover();
    setIsAnnual(annual);
    voiceEngine.speak(annual ? 'Switched to annual billing with 20 percent discount.' : 'Switched to monthly billing.');
  };

  return (
    <div 
      className="w-full text-slate-100 space-y-12 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      role="main"
      aria-label="Vision AI Pricing and Subscription Plans"
    >
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium">
          <CreditCard className="w-3.5 h-3.5" />
          <span>Flexible Infrastructure Plans</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
          Transparent, Predictable Pricing
        </h1>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          Scale effortlessly from individual prototyping to high-throughput enterprise vision workloads with sub-45ms latency SLAs.
        </p>

        {/* Audio Overview Trigger */}
        <div className="flex justify-center pt-2">
          <button
            id="pricing-btn-narrate"
            onClick={handleNarratePricing}
            data-voice-description="Narrate Pricing Comparison button. Press Enter to hear a spoken audio overview of the three pricing plans."
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-300 border border-blue-500/40 text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer shadow-sm"
          >
            <Headphones className="w-4 h-4 text-blue-400" />
            <span>Spoken Pricing Comparison</span>
          </button>
        </div>

        {/* Monthly vs Annual Toggle */}
        <div className="inline-flex items-center gap-2 p-1 rounded-xl bg-slate-900 border border-slate-800 mt-2">
          <button
            id="pricing-billing-monthly"
            onClick={() => handleBillingToggle(false)}
            data-voice-description="Monthly Billing button. Press Enter to calculate prices per month."
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              !isAnnual
                ? 'bg-blue-600 text-white shadow-sm font-semibold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Monthly Billing
          </button>
          <button
            id="pricing-billing-annual"
            onClick={() => handleBillingToggle(true)}
            data-voice-description="Annual Billing button with 20 percent discount. Press Enter to calculate annual rates."
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
              isAnnual
                ? 'bg-blue-600 text-white shadow-sm font-semibold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>Annual Billing</span>
            <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-mono border border-emerald-500/30">
              Save 20%
            </span>
          </button>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {PRICING_PLANS.map((plan) => {
          const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;
          return (
            <div
              key={plan.id}
              tabIndex={0}
              data-voice-description={`Plan: ${plan.name}. Price: $${price} per month. Quota: ${plan.quota}. Description: ${plan.description}. Press Enter on the select button below to activate.`}
              className={`relative rounded-2xl p-7 flex flex-col justify-between transition-all duration-200 ${
                plan.highlight
                  ? 'bg-slate-900 border-2 border-blue-500 shadow-xl'
                  : 'bg-slate-900/80 border border-slate-800 hover:border-slate-700'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-blue-600 text-white text-[11px] font-medium shadow-sm">
                  {plan.badge}
                </div>
              )}

              <div className="space-y-6">
                {/* Plan Header */}
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-normal">
                    {plan.description}
                  </p>
                </div>

                {/* Price Display */}
                <div className="space-y-1 pb-4 border-b border-slate-800">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-bold text-white font-mono">
                      ${price}
                    </span>
                    <span className="text-xs text-slate-400">
                      / {isAnnual ? 'month (billed annually)' : 'month'}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 flex items-center gap-2 pt-1 font-mono">
                    <span>{plan.quota}</span>
                    <span>•</span>
                    <span>{plan.concurrency}</span>
                  </div>
                </div>

                {/* Feature Checklist */}
                <div className="space-y-2.5">
                  <span className="text-xs font-semibold text-slate-300 block">
                    What's included:
                  </span>
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span className="leading-snug">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Call to Action Button */}
              <div className="pt-6 mt-6 border-t border-slate-800">
                <button
                  id={`pricing-btn-${plan.id}`}
                  onClick={() => {
                    voiceEngine.speak(`Selected ${plan.name} plan at $${price} per month. Opening checkout activation modal.`);
                    onSelectPlan(plan, isAnnual);
                  }}
                  data-voice-description={`Select ${plan.name} plan button. Price: $${price} per month. Press Enter to checkout.`}
                  className={`w-full py-2.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all shadow-sm ${
                    plan.highlight
                      ? 'bg-blue-600 hover:bg-blue-500 text-white'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Enterprise SLA Guarantee Banner */}
      <div 
        className="p-6 rounded-xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6"
        tabIndex={0}
        data-voice-description="Enterprise Custom Deployment Banner: Need Custom On-Premise or Private VPC Deployment? Contact our enterprise engineering team."
      >
        <div className="space-y-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-sm font-bold text-white">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Need Custom On-Premise or Private VPC Deployment?</span>
          </div>
          <p className="text-xs text-slate-400">
            Dedicated TPU pods, custom model quantization, and Zero Data Retention configurations for regulated healthcare and defense industries.
          </p>
        </div>

        <button
          id="pricing-contact-sales"
          onClick={() => {
            soundEffects.playSelect();
            voiceEngine.speak('Contacting Enterprise Engineering team.');
          }}
          data-voice-description="Contact Enterprise Solutions button. Press Enter to request custom quotation."
          className="px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 whitespace-nowrap cursor-pointer transition-colors"
        >
          Contact Solutions Team
        </button>
      </div>
    </div>
  );
};
