'use client'

import { MainLayout } from '@/components/layout/main-layout'
import { ServiceCard } from '@/components/ui/service-card'
import { motion } from 'framer-motion'
import { Home, Building, RefreshCw, Eye, FileText, Palette, Hammer, Users, Lightbulb } from 'lucide-react'
import { useState } from 'react'

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const serviceCategories = [
    { id: 'All', name: 'All Services', icon: <Palette className="h-5 w-5" /> },
    { id: 'residential', name: 'Residential', icon: <Home className="h-5 w-5" /> },
    { id: 'commercial', name: 'Commercial', icon: <Building className="h-5 w-5" /> },
    { id: 'specialized', name: 'Specialized', icon: <Lightbulb className="h-5 w-5" /> },
  ];

  const services = [
    {
      id: 1,
      title: 'Residential Design',
      description: 'Transform your home into a personalized sanctuary with our bespoke residential design services. From concept to completion, we create spaces that reflect your unique style and lifestyle.',
      icon: <Home className="h-6 w-6 text-white" />,
      href: '/services/residential',
      category: 'residential',
      features: [
        'Space planning and layout optimization',
        'Custom furniture design',
        'Color consultation and material selection',
        'Lighting design',
        'Project management'
      ]
    },
    {
      id: 2,
      title: 'Commercial Spaces',
      description: 'Create inspiring work environments that boost productivity and reflect your brand identity. Our commercial design solutions are tailored to your business needs and objectives.',
      icon: <Building className="h-6 w-6 text-white" />,
      href: '/services/commercial',
      category: 'commercial',
      features: [
        'Brand-aligned design solutions',
        'Space efficiency optimization',
        'Ergonomic workspace planning',
        'Corporate culture integration',
        'Compliance with safety regulations'
      ]
    },
    {
      id: 3,
      title: 'Renovation & Remodeling',
      description: 'Revitalize your existing spaces with our expert renovation and remodeling solutions. We maximize the potential of your current layout while incorporating modern design elements.',
      icon: <RefreshCw className="h-6 w-6 text-white" />,
      href: '/services/renovation',
      category: 'residential',
      features: [
        'Structural assessment',
        'Permit acquisition',
        'Demolition and reconstruction',
        'Modernization of outdated systems',
        'Quality assurance'
      ]
    },
    {
      id: 4,
      title: '3D Visualization',
      description: 'Experience your future space before construction begins with our advanced 3D visualization services. See every detail and make informed decisions with confidence.',
      icon: <Eye className="h-6 w-6 text-white" />,
      href: '/services/visualization',
      category: 'specialized',
      features: [
        'Real-time rendering',
        'Virtual reality walkthroughs',
        'Material and lighting simulation',
        'Design iteration visualization',
        'Client presentation tools'
      ]
    },
    {
      id: 5,
      title: 'Architecture',
      description: 'From initial concept to final construction, our architectural services ensure seamless integration between design and structure for both residential and commercial projects.',
      icon: <FileText className="h-6 w-6 text-white" />,
      href: '/services/architecture',
      category: 'specialized',
      features: [
        'Conceptual design development',
        'Construction documentation',
        'Building permit assistance',
        'Construction administration',
        'Sustainable design principles'
      ]
    },
    {
      id: 6,
      title: 'Consultation',
      description: 'Get expert advice on design concepts, material selection, and project planning. Our consultation services provide valuable insights to guide your design journey.',
      icon: <Users className="h-6 w-6 text-white" />,
      href: '/services/consultation',
      category: 'specialized',
      features: [
        'Initial design assessment',
        'Budget planning guidance',
        'Material and vendor recommendations',
        'Project timeline estimation',
        'Ongoing design support'
      ]
    },
    {
      id: 7,
      title: 'Furniture & Decor',
      description: 'Complete your space with our carefully curated selection of furniture and décor. Our team sources and designs pieces that perfectly complement your interior design.',
      icon: <Hammer className="h-6 w-6 text-white" />,
      href: '/services/furniture-decor',
      category: 'residential',
      features: [
        'Custom furniture design',
        'Antique and vintage sourcing',
        'Artwork curation',
        'Window treatments',
        'Styling and staging'
      ]
    },
    {
      id: 8,
      title: 'Project Management',
      description: 'Our comprehensive project management services ensure your design project is completed on time, within budget, and to the highest quality standards.',
      icon: <FileText className="h-6 w-6 text-white" />,
      href: '/services/project-management',
      category: 'specialized',
      features: [
        'Vendor coordination',
        'Timeline management',
        'Budget oversight',
        'Quality control inspections',
        'Final project walkthrough'
      ]
    },
  ]

  const filteredServices = activeCategory === 'All'
    ? services
    : services.filter(service => service.category === activeCategory);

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
                Our Services
              </motion.h1>
              <motion.p
                className="text-xl text-muted-foreground mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Comprehensive design solutions tailored to your unique vision and lifestyle.
              </motion.p>
              <motion.p
                className="text-sm text-muted-foreground max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                From initial concept to final installation, we handle every aspect of your project with meticulous attention to detail.
              </motion.p>
            </div>
          </div>
        </section>

        {/* Featured Services */}
        <section className="py-16 bg-background border-b">
          <div className="container">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-heading font-bold mb-4">Most Popular Services</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Discover the services our clients value most for creating exceptional interior spaces.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {services
                .filter(service => service.id === 1 || service.id === 2 || service.id === 4)
                .map((service, index) => (
                  <motion.div
                    key={service.id}
                    className="bg-card border rounded-lg p-6 hover:shadow-md transition-shadow"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-heading font-semibold mb-2">{service.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{service.description}</p>
                    <a href={service.href} className="text-primary font-medium text-sm hover:underline">
                      Learn more
                    </a>
                  </motion.div>
                ))}
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20">
          <div className="container">
            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {serviceCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center px-4 py-2 rounded-full font-medium transition-colors ${
                    activeCategory === category.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted hover:bg-muted/80'
                  }`}
                >
                  <span className="mr-2">{category.icon}</span>
                  {category.name}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredServices.map((service, index) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <ServiceCard
                    title={service.title}
                    description={service.description}
                    icon={service.icon}
                    href={service.href}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20 bg-muted/50">
          <div className="container">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Our Design Process</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-4">
                A structured approach to ensure every project meets the highest standards of excellence.
              </p>
              <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
                Our proven methodology ensures seamless collaboration and exceptional results.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  step: '01',
                  title: 'Discovery & Consultation',
                  description: 'We begin with an in-depth consultation to understand your vision, needs, budget, and timeline. This foundational step ensures we align our approach with your goals.'
                },
                {
                  step: '02',
                  title: 'Concept Development',
                  description: 'Our team creates initial design concepts and presents them for your feedback. We refine ideas until we have a direction that excites you.'
                },
                {
                  step: '03',
                  title: 'Design Refinement',
                  description: 'We develop detailed plans, material selections, and 3D visualizations. This stage brings your vision to life with precision and clarity.'
                },
                {
                  step: '04',
                  title: 'Implementation & Delivery',
                  description: 'Our project managers oversee execution to ensure flawless delivery. We handle all details, from procurement to installation, keeping you informed throughout.'
                }
              ].map((item, index) => (
                <motion.div
                  key={item.step}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-heading font-bold text-xl mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-heading font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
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
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Ready to Transform Your Space?</h2>
                <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Schedule a consultation with our design experts to discuss your vision and explore possibilities. Let us help you create a space that reflects your unique style and enhances your lifestyle.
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