"use client";

import { SectionHeader } from "@/components/ui";
import { pricingConfig } from "@/config";
import { usePricingToggle } from "./hooks";
import { PricingToggle, PricingCard } from "./components";

export function Pricing() {
  const { annual, setAnnual } = usePricingToggle();

  return (
    <section
      id="pricing"
      className="py-24 relative overflow-hidden bg-neutral-50"
    >
      <div className="w-full mx-auto px-4 md:px-8 lg:px-12 xl:px-16 relative z-10">
        <SectionHeader
          label={pricingConfig.label}
          title={pricingConfig.title}
          subtitle={pricingConfig.subtitle}
        />

        <PricingToggle annual={annual} onToggle={setAnnual} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingConfig.plans.map((plan, index) => (
            <PricingCard key={index} plan={plan} annual={annual} />
          ))}
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-40 left-10 w-32 h-32 border border-black/10"></div>
      <div className="absolute bottom-20 right-10 w-48 h-48 border-2 border-black/5"></div>
    </section>
  );
}
