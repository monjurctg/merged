'use client'

import { MainLayout } from '@/components/layout/main-layout'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { ArrowLeft, Download, Share2, Calendar, MapPin, Ruler, Clock, User } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { getProjectBySlug, Project } from '@/lib/api'

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const router = useRouter()
  const [project, setProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch project data from API
  useEffect(() => {
    const fetchProject = async () => {
      try {
        const response = await getProjectBySlug(params.slug)
        if (response.success) {
          setProject(response.data)
        } else {
          setError('Project not found')
        }
      } catch (err) {
        console.error('Error fetching project:', err)
        setError('Failed to load project')
      } finally {
        setLoading(false)
      }
    }

    if (params.slug) {
      fetchProject()
    }
  }, [params.slug])

  if (loading) {
    return (
      <MainLayout>
        <div className="pt-20">
          {/* Back Button */}
          <section className="py-6 border-b">
            <div className="container">
              <Button variant="ghost" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Portfolio
              </Button>
            </div>
          </section>

          <section className="py-20 bg-muted/50">
            <div className="container">
              <div className="max-w-4xl mx-auto text-center">
                <motion.h1
                  className="text-4xl md:text-5xl font-heading font-bold mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  Loading Project...
                </motion.h1>
              </div>
            </div>
          </section>
        </div>
      </MainLayout>
    )
  }

  if (error || !project) {
    return (
      <MainLayout>
        <div className="pt-20">
          {/* Back Button */}
          <section className="py-6 border-b">
            <div className="container">
              <Button variant="ghost" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Portfolio
              </Button>
            </div>
          </section>

          <section className="py-20 bg-muted/50">
            <div className="container">
              <div className="max-w-4xl mx-auto text-center">
                <motion.h1
                  className="text-4xl md:text-5xl font-heading font-bold mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  {error || 'Project Not Found'}
                </motion.h1>
                <p className="text-muted-foreground text-lg">
                  The project you're looking for doesn't exist or couldn't be loaded.
                </p>
              </div>
            </div>
          </section>
        </div>
      </MainLayout>
    )
  }

  // Transform project data to match existing structure
  const projectData = {
    title: project.title,
    category: project.category,
    location: project.location || 'Location not specified',
    year: project.year?.toString() || new Date().getFullYear().toString(),
    description: project.description,
    overview: [
      { label: 'Client', value: 'Private Residence', icon: <User className="h-4 w-4" /> },
      { label: 'Project Type', value: project.category, icon: null },
      { label: 'Duration', value: '8 months', icon: <Clock className="h-4 w-4" /> },
      { label: 'Size', value: '3,200 sq ft', icon: <Ruler className="h-4 w-4" /> },
      { label: 'Location', value: project.location || 'Location not specified', icon: <MapPin className="h-4 w-4" /> },
      { label: 'Year', value: project.year?.toString() || new Date().getFullYear().toString(), icon: <Calendar className="h-4 w-4" /> },
    ],
    materials: project.materials || [
      'Italian marble countertops',
      'Custom oak wood flooring',
      'Smart home automation system',
      'Energy-efficient LED lighting',
      'Premium stainless steel appliances',
      'Floor-to-ceiling windows'
    ],
    images: [
      { id: 1, alt: `${project.title} - Image 1` },
      { id: 2, alt: `${project.title} - Image 2` },
      { id: 3, alt: `${project.title} - Image 3` },
      { id: 4, alt: `${project.title} - Image 4` },
      { id: 5, alt: `${project.title} - Image 5` },
      { id: 6, alt: `${project.title} - Image 6` },
    ],
    beforeAfter: [
      { id: 1, before: 'Before renovation', after: 'After renovation' },
      { id: 2, before: 'Original kitchen', after: 'Modern kitchen' },
    ],
    relatedProjects: [
      {
        title: 'Corporate Office',
        category: 'Commercial',
        href: '/project/corporate-office',
      },
      {
        title: 'Minimalist Loft',
        category: 'Residential',
        href: '/project/minimalist-loft',
      },
    ],
    challenges: [
      'Maximizing natural light in a high-rise building',
      'Creating distinct zones in an open-concept layout',
      'Integrating smart home technology seamlessly',
      'Balancing contemporary aesthetics with timeless appeal'
    ],
    solutions: [
      'Installed floor-to-ceiling windows with motorized blinds',
      'Used furniture placement and area rugs to define spaces',
      'Concealed all technology behind custom panels',
      'Selected neutral color palette with bold accent pieces'
    ]
  }

  return (
    <MainLayout>
      <div className="pt-20">
        {/* Back Button */}
        <section className="py-6 border-b">
          <div className="container">
            <Button variant="ghost" onClick={() => router.back()}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Portfolio
            </Button>
          </div>
        </section>

        {/* Hero Section */}
        <section className="py-12 bg-muted/50">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                  {projectData.category}
                </span>
                <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">{projectData.title}</h1>
                <p className="text-muted-foreground text-lg">{projectData.location} • {projectData.year}</p>
              </motion.div>

              <motion.div
                className="flex flex-wrap gap-4 mt-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Button>
                  <Download className="h-4 w-4 mr-2" />
                  Download Case Study
                </Button>
                <Button variant="outline">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share Project
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Project Banner */}
        <section className="py-12">
          <div className="container">
            <div className="bg-muted h-96 rounded-lg flex items-center justify-center">
              <p className="text-muted-foreground">Project Banner Image</p>
            </div>
          </div>
        </section>

        {/* Project Overview */}
        <section className="py-20 bg-muted/50">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <motion.div
                className="lg:col-span-2"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl font-heading font-bold mb-6">Project Overview</h2>
                <p className="text-muted-foreground text-lg mb-8">
                  {projectData.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {projectData.overview.map((item, index) => (
                    <div key={index} className="flex items-center">
                      {item.icon && (
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mr-3 flex-shrink-0">
                          {item.icon}
                        </div>
                      )}
                      <div>
                        <span className="font-medium block">{item.label}:</span>
                        <span className="text-muted-foreground">{item.value}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-heading font-semibold mb-4 flex items-center">
                      <span className="h-2 w-2 rounded-full bg-primary mr-2"></span>
                      Challenges
                    </h3>
                    <ul className="space-y-3">
                      {projectData.challenges.map((challenge, index) => (
                        <li key={index} className="flex items-start">
                          <span className="h-2 w-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                          <span className="text-muted-foreground">{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-semibold mb-4 flex items-center">
                      <span className="h-2 w-2 rounded-full bg-primary mr-2"></span>
                      Solutions
                    </h3>
                    <ul className="space-y-3">
                      {projectData.solutions.map((solution, index) => (
                        <li key={index} className="flex items-start">
                          <span className="h-2 w-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                          <span className="text-muted-foreground">{solution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="text-xl font-heading font-semibold mb-4">Materials & Finishes</h3>
                <ul className="space-y-3 mb-8">
                  {projectData.materials.map((material, index) => (
                    <li key={index} className="flex items-start">
                      <span className="h-2 w-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                      <span className="text-muted-foreground">{material}</span>
                    </li>
                  ))}
                </ul>

                <div className="bg-card border rounded-lg p-6">
                  <h4 className="font-heading font-semibold mb-3">Project Value</h4>
                  <p className="text-muted-foreground mb-4">
                    This project demonstrates our commitment to creating spaces that are not only visually stunning but also functional and sustainable.
                  </p>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <span className="h-2 w-2 rounded-full bg-primary mr-2"></span>
                    <span>Completed on time and within budget</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="py-20">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-heading font-bold mb-6">Project Gallery</h2>
              <p className="text-muted-foreground mb-12 max-w-2xl">
                A visual journey through the transformation of this exceptional space.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {projectData.images.map((image, index) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group cursor-pointer"
                >
                  <div className="bg-muted h-64 rounded-lg flex items-center justify-center overflow-hidden relative">
                    <p className="text-muted-foreground">{image.alt}</p>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <span className="text-white font-medium text-center px-4">{image.alt}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="text-center">
              <Button variant="outline" className="px-8 py-2">
                <Download className="h-4 w-4 mr-2" />
                Download High-Resolution Images
              </Button>
            </div>
          </div>
        </section>

        {/* Before/After */}
        <section className="py-20 bg-muted/50">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-heading font-bold mb-6">Before & After</h2>
              <p className="text-muted-foreground mb-12 max-w-2xl">
                Witness the remarkable transformation of key spaces in this project.
              </p>
            </motion.div>

            <div className="space-y-16">
              {projectData.beforeAfter.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-heading font-semibold">{item.before} vs {item.after}</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-card border rounded-lg overflow-hidden">
                      <div className="h-80 bg-muted flex items-center justify-center">
                        <p className="text-muted-foreground">Before Image</p>
                      </div>
                      <div className="p-4 bg-muted/50 text-center">
                        <span className="font-medium">Before</span>
                      </div>
                    </div>
                    <div className="bg-card border rounded-lg overflow-hidden">
                      <div className="h-80 bg-muted flex items-center justify-center">
                        <p className="text-muted-foreground">After Image</p>
                      </div>
                      <div className="p-4 bg-muted/50 text-center">
                        <span className="font-medium">After</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-16 text-center">
              <Button className="px-8 py-3">
                View Full Transformation Timeline
              </Button>
            </div>
          </div>
        </section>

        {/* Related Projects */}
        <section className="py-20">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-heading font-bold mb-6">Related Projects</h2>
              <p className="text-muted-foreground mb-12 max-w-2xl">
                Explore more of our exceptional design work.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {projectData.relatedProjects.map((related, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="bg-card border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="h-64 bg-muted relative">
                      <div className="absolute top-4 right-4">
                        <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                          {related.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-heading font-semibold mt-2 mb-4">{related.title}</h3>
                      <Button variant="link" className="p-0 h-auto" asChild>
                        <a href={related.href}>View project</a>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="text-center">
              <a
                href="/portfolio"
                className="inline-flex items-center px-6 py-3 border border-primary text-primary rounded-full font-medium hover:bg-primary/10 transition-colors"
              >
                View Full Portfolio
              </a>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Transform Your Space with Us</h2>
              <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-8 text-lg">
                Ready to create a space that reflects your unique style and enhances your lifestyle? Our team of expert designers is here to bring your vision to life.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-3 bg-background text-foreground rounded-full font-medium hover:opacity-90 transition-opacity"
                >
                  Schedule a Consultation
                </a>
                <a
                  href="/services"
                  className="inline-flex items-center justify-center px-8 py-3 border border-background text-background rounded-full font-medium hover:bg-background/10 transition-colors"
                >
                  Explore Our Services
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </MainLayout>
  )
}