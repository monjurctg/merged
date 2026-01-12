'use client'

import { MainLayout } from '@/components/layout/main-layout'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'

export default function PricingPage() {
  const pricingPlans = [
    {
      name: 'Concept Design',
      price: '$2,500',
      description: 'Perfect for clients who need design guidance but want to manage implementation themselves.',
      features: [
        'Initial consultation (2 hours)',
        'Space planning and layout',
        'Mood board and material selection',
        '3D visualization renderings',
        'Shopping list with sources',
        '2 rounds of revisions'
      ],
      cta: 'Get Started',
      popular: false,
    },
    {
      name: 'Full Service',
      price: '$150/sq ft',
      description: 'Comprehensive design service from concept to completion with project management.',
      features: [
        'Everything in Concept Design',
        'Detailed construction drawings',
        'Full project management',
        'Vendor coordination',
        'Installation supervision',
        'Styling and accessorizing',
        'Unlimited revisions'
      ],
      cta: 'Get Started',
      popular: true,
    },
    {
      name: 'Consultation',
      price: '$300/hour',
      description: 'Expert advice for specific design challenges or project guidance.',
      features: [
        'One-on-one consultation',
        'Design recommendations',
        'Material and finish guidance',
        'Space optimization tips',
        'Follow-up email support'
      ],
      cta: 'Book Now',
      popular: false,
    },
  ]

  const faqs = [
    {
      question: 'How is the pricing determined for full-service projects?',
      answer: 'Our full-service pricing is based on the square footage of the space, complexity of the design, and specific client requirements. We provide a detailed proposal after the initial consultation.'
    },
    {
      question: 'Do you offer payment plans?',
      answer: 'Yes, we offer flexible payment plans for projects over $10,000. Typically, we require a 50% deposit to begin, with the balance divided into milestone payments throughout the project.'
    },
    {
      question: 'What is included in the concept design package?',
      answer: 'The concept design package includes all the foundational elements needed to visualize and implement your design, including space planning, material selection, and 3D renderings.'
    },
    {
      question: 'How long does a typical project take?',
      answer: 'Timeline varies by project scope. Concept design typically takes 4-6 weeks, while full-service residential projects can take 3-6 months depending on size and complexity.'
    },
  ]

  return (
    <MainLayout>
      <div className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-muted/50">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <motion.h1
                className="text-4xl md:text-5xl font-heading font-bold mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                Investment in Excellence
              </motion.h1>
              <motion.p
                className="text-xl text-muted-foreground mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Transparent pricing designed to deliver exceptional value for your luxury interior design project.
              </motion.p>
            </div>
          </div>
        </section>

        {/* Pricing Plans */}
        <section className="py-20">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {pricingPlans.map((plan, index) => (
                <motion.div
                  key={plan.name}
                  className={`bg-card border rounded-lg overflow-hidden h-full flex flex-col ${
                    plan.popular ? 'border-primary ring-2 ring-primary/20 relative' : ''
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {plan.popular && (
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </div>
                  )}

                  <div className="p-8 flex-grow">
                    <h3 className="text-2xl font-heading font-bold mb-2">{plan.name}</h3>
                    <div className="mb-4">
                      <span className="text-3xl font-heading font-bold">{plan.price}</span>
                      {plan.name === 'Full Service' && (
                        <span className="text-muted-foreground">/sq ft</span>
                      )}
                    </div>
                    <p className="text-muted-foreground mb-6">{plan.description}</p>

                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start">
                          <Check className="h-5 w-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-8 pt-0">
                    <Button
                      className="w-full"
                      variant={plan.popular ? 'default' : 'outline'}
                    >
                      {plan.cta}
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Custom Solutions */}
        <section className="py-20 bg-muted/50">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Custom Solutions</h2>
                <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Every project is unique. We create tailored packages to meet your specific needs and budget.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                <motion.div
                  className="bg-card border rounded-lg p-8 text-left"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <h3 className="text-xl font-heading font-semibold mb-4">Commercial Projects</h3>
                  <p className="text-muted-foreground mb-6">
                    Specialized pricing for office spaces, retail environments, hospitality, and other commercial ventures.
                  </p>
                  <Button variant="outline">Learn More</Button>
                </motion.div>

                <motion.div
                  className="bg-card border rounded-lg p-8 text-left"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <h3 className="text-xl font-heading font-semibold mb-4">Renovation Services</h3>
                  <p className="text-muted-foreground mb-6">
                    Competitive rates for updating and transforming existing spaces with modern design solutions.
                  </p>
                  <Button variant="outline">Learn More</Button>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20">
          <div className="container">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Frequently Asked Questions</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Everything you need to know about our pricing and process.
              </p>
            </motion.div>

            <div className="max-w-3xl mx-auto space-y-6">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  className="bg-card border rounded-lg p-6 text-left"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <h3 className="text-lg font-heading font-semibold mb-2">{faq.question}</h3>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Ready to Begin Your Project?</h2>
            <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-8 text-lg">
              Schedule a consultation to discuss your design needs and receive a personalized proposal.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-3 bg-background text-foreground rounded-full font-medium hover:opacity-90 transition-opacity"
            >
              Schedule Consultation
            </a>
          </div>
        </section>
      </div>
    </MainLayout>
  )
}