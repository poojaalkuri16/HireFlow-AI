'use client'

import { Navigation } from '@/components/landing/navigation'
import { Footer } from '@/components/global/footer'
import { Check } from 'lucide-react'
import Link from 'next/link'

export default function PricingPage() {
  const plans = [
    {
      name: 'Starter',
      price: '$99',
      period: '/month',
      description: 'Perfect for small teams getting started',
      features: [
        'Up to 5 job postings',
        'Basic candidate filtering',
        'Email notifications',
        'Standard support',
        '500 candidate profiles/month',
      ],
      cta: 'Get Started',
    },
    {
      name: 'Professional',
      price: '$299',
      period: '/month',
      description: 'For growing recruitment teams',
      features: [
        'Unlimited job postings',
        'Advanced AI matching',
        'Interview scheduling tools',
        'Priority support',
        'Unlimited candidate profiles',
        'Custom workflows',
        'Team collaboration',
      ],
      cta: 'Get Started',
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'pricing',
      description: 'For large-scale operations',
      features: [
        'Everything in Professional',
        'Dedicated account manager',
        'Custom integrations',
        'Advanced analytics',
        'White-label options',
        '24/7 phone support',
        'SLA guarantee',
      ],
      cta: 'Contact Sales',
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
        {/* Header */}
        <section className="py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl font-bold tracking-tight lg:text-6xl text-balance mb-6">
              Simple, Transparent <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Pricing</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Choose the perfect plan for your recruitment needs. All plans include a 14-day free trial.
            </p>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid md:grid-cols-3 gap-8">
              {plans.map((plan, index) => (
                <div
                  key={index}
                  className={`rounded-lg border transition-all ${
                    plan.highlighted
                      ? 'border-primary bg-primary/5 shadow-lg scale-105'
                      : 'border-border bg-card hover:border-primary/50'
                  } p-8`}
                >
                  {plan.highlighted && (
                    <div className="mb-4 inline-block rounded-full bg-primary/20 px-3 py-1 text-sm font-medium text-primary">
                      Most Popular
                    </div>
                  )}
                  
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm mb-6">{plan.description}</p>
                  
                  <div className="mb-6">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground ml-2">{plan.period}</span>
                  </div>

                  <Link
                    href="/signup"
                    className={`block w-full rounded-lg py-3 font-medium text-center transition-all mb-8 ${
                      plan.highlighted
                        ? 'bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg'
                        : 'border border-primary/30 text-foreground hover:bg-primary/10'
                    }`}
                  >
                    {plan.cta}
                  </Link>

                  <div className="space-y-4">
                    {plan.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-foreground/80">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {[
                { q: 'Can I change my plan anytime?', a: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle.' },
                { q: 'Is there a setup fee?', a: 'No setup fees. You only pay the monthly subscription price. Cancel anytime with no penalties.' },
                { q: 'Do you offer discounts for annual billing?', a: 'Yes! Subscribe annually and save 20% compared to monthly billing.' },
              ].map((item, i) => (
                <div key={i} className="border border-border rounded-lg p-6">
                  <h3 className="font-semibold mb-2">{item.q}</h3>
                  <p className="text-muted-foreground">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
