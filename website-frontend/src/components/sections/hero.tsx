'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ChevronDown, Calendar } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-black">
      {/* Background video */}
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-gradient-to-r from-black/80 to-black/40"></div>
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="https://bdinterior.com/wp-content/uploads/2025/09/homepage-Video-3.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="container relative z-10 py-20">
        <div className="max-w-2xl">
          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 text-white leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Inspiring Interiors
          </motion.h1>

          <motion.h2
            className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold mb-6 text-white leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Crafting Mindfully Caring Spaces
          </motion.h2>

          <motion.p
            className="text-xl text-white/90 mb-10 max-w-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            We transform spaces into personalized, functional, and<br /> elegant environments that reflect your unique taste.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button
              size="lg"
              className="px-8 py-6 text-base rounded-full bg-amber-600 hover:bg-amber-700"
              asChild
            >
              <Link href="/portfolio">View Our Work</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="px-8 py-6 text-base rounded-full border-white text-white hover:bg-white/10"
              onClick={() => {
                // Calendly integration with fallback
                if (typeof window !== 'undefined') {
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  if ((window as any).Calendly || (window as any).calendlyScriptLoaded) {
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    (window as any).Calendly.initPopupWidget({url: 'https://calendly.com/bdinterior/consultation'});
                  } else {
                    // Fallback: open in new tab if Calendly is not available
                    window.open('https://calendly.com/bdinterior/consultation', '_blank');
                  }
                }
              }}
            >
              <Calendar className="mr-2 h-5 w-5" />
              Schedule Consultation
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <div className="flex flex-col items-center">
          <span className="text-sm mb-2">Scroll to explore</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </div>
      </motion.div>
    </section>
  )
}