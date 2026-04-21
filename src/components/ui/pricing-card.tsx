
"use client"

import * as React from "react"
import { Check, ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import NumberFlow from "@number-flow/react"

export interface PricingTier {
  name: string
  price: Record<string, number | string>
  description: string
  features: string[]
  cta: string
  highlighted?: boolean
  popular?: boolean
}

interface PricingCardProps {
  tier: PricingTier
  paymentFrequency: string
}

export function PricingCard({ tier, paymentFrequency }: PricingCardProps) {
  const price = tier.price[paymentFrequency]
  const isHighlighted = tier.highlighted
  const isPopular = tier.popular
  const currentMonth = new Date().toLocaleString('en-US', { month: 'long' });

  const handleClick = () => {
    const stripeLinks = {
      monthly: 'https://buy.stripe.com/14k7vK1sdctI70Q6or',
      quarterly: 'https://buy.stripe.com/5kAg2gfj3alA70QcMO'
    };
    window.open(stripeLinks[paymentFrequency], '_blank');
  };

  const getButtonText = () => {
    if (typeof price !== 'number') {
      return `Purchase Now`;
    }
    return `Purchase Now for $${price.toLocaleString()}`;
  };

  return (
    <Card
      className={cn(
        "relative flex flex-col gap-8 overflow-hidden p-6 cursor-pointer transition-all hover:shadow-lg",
        isHighlighted
          ? "bg-foreground text-background"
          : "bg-background text-foreground",
        isPopular && "ring-2 ring-primary"
      )}
      onClick={handleClick}
    >
      {isHighlighted && <HighlightedBackground />}
      {isPopular && <PopularBackground />}

      <div className="flex flex-col gap-3">
        <h2 className="flex items-center gap-3 text-xl font-medium capitalize">
          {tier.name}
        </h2>
        <p className="text-xs font-medium text-[#fe4167] bg-[#fe4167]/10 px-3 py-1.5 rounded-full md:absolute md:top-6 md:right-6">
          Limited availability, 2 spots for {currentMonth}
        </p>
      </div>

      <div className="flex items-baseline gap-2">
        {typeof price === "number" ? (
          <>
            <NumberFlow
              format={{
                style: "currency",
                currency: "USD",
                minimumFractionDigits: 0,
                maximumFractionDigits: 0
              }}
              value={price}
              className="text-5xl font-medium"
            />
            <p className="text-xl text-muted-foreground">
              Per Month
            </p>
          </>
        ) : (
          <h1 className="text-5xl font-medium">{price}</h1>
        )}
      </div>

      <div className="flex-1 space-y-2">
        <h3 className="text-sm font-medium">{tier.description}</h3>
        <ul className="space-y-2">
          {tier.features.map((feature, index) => (
            <li
              key={index}
              className={cn(
                "flex items-center gap-2 text-sm font-medium",
                isHighlighted ? "text-background" : "text-muted-foreground"
              )}
            >
              <Check className="h-4 w-4" />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <Button
        className={cn(
          "w-full text-lg z-10",
          isHighlighted 
            ? "bg-[#fe4167] hover:bg-[#fe4167]/90 text-white" 
            : "bg-[#fe4167] hover:bg-[#fe4167]/90 text-white"
        )}
        onClick={(e) => {
          e.stopPropagation();
          handleClick();
        }}
      >
        {getButtonText()} <ArrowRight className="ml-2" />
      </Button>
    </Card>
  )
}

const HighlightedBackground = () => (
  <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:45px_45px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
)

const PopularBackground = () => (
  <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.1),rgba(255,255,255,0))]" />
)
