'use client'

import { MainLayout } from '@/components/layout/main-layout'
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

export default function TestimonialsPage() {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Homeowner',
      company: 'Manhattan Residence',
      content: 'The team at Luxe Design transformed our outdated apartment into a modern masterpiece. Their attention to detail and creative vision exceeded all expectations. Every element was thoughtfully considered, from the custom cabinetry to the lighting design.',
      rating: 5,
      project: 'Modern Penthouse Renovation',
      date: 'March 2023',
      image: '/placeholder-client-1.jpg'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'CEO',
      company: 'Tech Innovations Inc.',
      content: 'Our new office space has dramatically improved employee satisfaction and productivity. The design perfectly reflects our company culture while providing functional workspaces. The team was professional, responsive, and delivered exactly what we needed.',
      rating: 5,
      project: 'Corporate Office Design',
      date: 'June 2023',
      image: '/placeholder-client-2.jpg'
    },
    {
      id: 3,
      name: 'Emma Rodriguez',
      role: 'Hotel Owner',
      company: 'Boutique Hotels Group',
      content: 'Working with Luxe Design on our hotel renovation was a game-changer. The attention to detail and creative solutions elevated our guest experience. Our occupancy rates have increased by 35% since the redesign, and guest reviews consistently praise the interior design.',
      rating: 5,
      project: 'Boutique Hotel Renovation',
      date: 'September 2022',
      image: '/placeholder-client-3.jpg'
    },
    {
      id: 4,
      name: 'James Wilson',
      role: 'Restaurant Owner',
      company: 'Urban Bistro',
      content: 'The transformation of our restaurant space was remarkable. Luxe Design understood our vision for a warm, inviting dining experience and brought it to life with stunning results. Our customers constantly compliment the ambiance, and it has become a key differentiator for our brand.',
      rating: 5,
      project: 'Restaurant Interior Design',
      date: 'January 2023',
      image: '/placeholder-client-4.jpg'
    },
    {
      id: 5,
      name: 'Patricia Lee',
      role: 'Homeowner',
      company: 'West Village Residence',
      content: 'From our initial consultation to the final walkthrough, the Luxe Design team was exceptional. They listened to our needs, offered creative solutions, and managed the project seamlessly. Our home is now everything we dreamed of and more.',
      rating: 5,
      project: 'Luxury Villa Renovation',
      date: 'November 2023',
      image: '/placeholder-client-5.jpg'
    },
    {
      id: 6,
      name: 'Robert Thompson',
      role: 'Retail Director',
      company: 'Luxury Fashion Brand',
      content: 'The flagship store design by Luxe Design has become a destination in itself. The spatial planning and material selection perfectly showcase our products while creating an immersive brand experience. Sales have increased significantly since the store opening.',
      rating: 5,
      project: 'Retail Store Design',
      date: 'August 2023',
      image: '/placeholder-client-6.jpg'
    }
  ]

  const stats = [
    { value: '98%', label: 'Client Satisfaction' },
    { value: '150+', label: 'Projects Completed' },
    { value: '500+', label: 'Happy Clients' },
    { value: '12', label: 'Years Experience' }
  ]

  return (
    <MainLayout>
      <div className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-muted/50">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center">
              <motion.h1
                className="text-4xl md:text-5xl font-heading font-bold mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                Client Testimonials
              </motion.h1>
              <motion.p
                className="text-xl text-muted-foreground mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Hear what our clients have to say about their experience with Luxe Design.
              </motion.p>
              <motion.p
                className="text-muted-foreground max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Our commitment to excellence is reflected in the satisfaction of our valued clients.
                Read their stories and discover why they choose Luxe Design for their interior projects.
              </motion.p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-background border-b">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="text-3xl font-heading font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Grid */}
        <section className="py-20">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  className="bg-card border rounded-lg p-6 h-full flex flex-col"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                    ))}
                  </div>

                  <div className="flex-grow">
                    <p className="text-muted-foreground mb-6 relative">
                      <Quote className="h-6 w-6 text-primary/20 absolute -top-2 -left-2" />
                      "{testimonial.content}"
                    </p>
                  </div>

                  <div className="flex items-center mt-4 pt-4 border-t">
                    <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mr-4">
                      <span className="text-muted-foreground font-medium">{testimonial.name.charAt(0)}</span>
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.role}, {testimonial.company}</p>
                    </div>
                  </div>

                  <div className="mt-4 text-sm text-muted-foreground">
                    <p className="font-medium">{testimonial.project}</p>
                    <p>{testimonial.date}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Testimonials */}
        <section className="py-20 bg-muted/50">
          <div className="container">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Featured Reviews</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Exceptional projects that showcase our commitment to excellence.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {testimonials.slice(0, 2).map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  className="bg-card border rounded-lg p-8"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <div className="flex mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-6 w-6 text-yellow-500 fill-current" />
                    ))}
                  </div>

                  <blockquote className="text-muted-foreground mb-8 relative">
                    <Quote className="h-8 w-8 text-primary/20 absolute -top-4 -left-4" />
                    <p className="text-lg">"{testimonial.content}"</p>
                  </blockquote>

                  <div className="flex items-center">
                    <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mr-4">
                      <span className="text-muted-foreground font-medium text-xl">{testimonial.name.charAt(0)}</span>
                    </div>
                    <div>
                      <h4 className="text-xl font-heading font-semibold">{testimonial.name}</h4>
                      <p className="text-muted-foreground">{testimonial.role}, {testimonial.company}</p>
                      <p className="text-sm text-muted-foreground mt-1">{testimonial.project} • {testimonial.date}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container">
            <div className="bg-card border rounded-lg p-8 md:p-12 text-center max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Ready to Join Our Satisfied Clients?</h2>
                <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Experience the Luxe Design difference for yourself. Schedule a consultation with our design experts today.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:opacity-90 transition-opacity"
                  >
                    Schedule Consultation
                  </a>
                  <a
                    href="/portfolio"
                    className="inline-flex items-center justify-center px-8 py-3 border border-primary text-primary rounded-full font-medium hover:bg-primary/10 transition-colors"
                  >
                    View Our Portfolio
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  )
}