'use client'

import { MainLayout } from '@/components/layout/main-layout'
import { motion } from 'framer-motion'
import { Award, Users, Target, Lightbulb, Heart, Star } from 'lucide-react'
import { useState, useEffect } from 'react'
import { getTeamMembers, TeamMember } from '@/lib/api'

export default function AboutPage() {
  const timelineEvents = [
    {
      year: '2012',
      title: 'Founded',
      description: 'Luxe Design Studio was established with a vision to create exceptional interior spaces.',
    },
    {
      year: '2015',
      title: 'First Major Project',
      description: 'Completed our first luxury residential project, setting the standard for our future work.',
    },
    {
      year: '2018',
      title: 'Team Expansion',
      description: 'Grew our team to include architects, designers, and project managers.',
    },
    {
      year: '2020',
      title: 'Commercial Division',
      description: 'Launched our commercial design division to serve corporate clients.',
    },
    {
      year: '2023',
      title: 'International Recognition',
      description: 'Received multiple design awards and expanded our services globally.',
    },
  ]

  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch team members from API
  useEffect(() => {
    const fetchTeamMembers = async () => {
      try {
        const response = await getTeamMembers();
        if (response.success) {
          setTeamMembers(response.data);
        }
      } catch (error) {
        console.error('Error fetching team members:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTeamMembers();
  }, []);

  const values = [
    {
      title: 'Excellence',
      description: 'We strive for perfection in every detail, delivering results that exceed expectations.',
      icon: <Star className="h-6 w-6" />
    },
    {
      title: 'Innovation',
      description: 'We embrace cutting-edge design trends and technologies to create forward-thinking spaces.',
      icon: <Lightbulb className="h-6 w-6" />
    },
    {
      title: 'Integrity',
      description: 'We maintain the highest ethical standards in all our professional relationships.',
      icon: <Target className="h-6 w-6" />
    },
    {
      title: 'Collaboration',
      description: 'We believe in the power of teamwork and client partnership for exceptional outcomes.',
      icon: <Users className="h-6 w-6" />
    },
    {
      title: 'Sustainability',
      description: 'We prioritize eco-friendly materials and practices for responsible design.',
      icon: <Heart className="h-6 w-6" />
    },
  ]

  const stats = [
    { value: '150+', label: 'Projects Completed' },
    { value: '98%', label: 'Client Satisfaction' },
    { value: '25', label: 'Team Members' },
    { value: '12', label: 'Years Experience' },
    { value: '15', label: 'Industry Awards' },
    { value: '25', label: 'Countries Served' },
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
                Our Story
              </motion.h1>
              <motion.p
                className="text-xl text-muted-foreground mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Crafting exceptional interiors with passion, precision, and purpose since 2012.
              </motion.p>
              <motion.p
                className="text-muted-foreground max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                For over a decade, we've been transforming spaces and exceeding client expectations with our innovative design solutions.
              </motion.p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-background border-b">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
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
                  <div className="text-muted-foreground text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl font-heading font-bold mb-6">Our Mission</h2>
                <p className="text-muted-foreground mb-6">
                  To transform spaces into extraordinary environments that inspire, comfort, and reflect the unique personality of each client.
                </p>
                <p className="text-muted-foreground">
                  We believe that great design is not just about aesthetics—it's about creating functional, sustainable, and emotionally resonant spaces.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl font-heading font-bold mb-6">Our Vision</h2>
                <p className="text-muted-foreground mb-6">
                  To be recognized globally as pioneers of luxury interior design, setting new standards for innovation and excellence.
                </p>
                <p className="text-muted-foreground">
                  We envision a world where beautifully designed spaces enhance the quality of life for everyone.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl font-heading font-bold mb-6">Our Values</h2>
                <div className="space-y-6">
                  {values.map((value, index) => (
                    <div key={index} className="flex">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mr-4 flex-shrink-0">
                        {value.icon}
                      </div>
                      <div>
                        <h3 className="font-heading font-semibold mb-1">{value.title}</h3>
                        <p className="text-muted-foreground text-sm">{value.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 bg-muted/50">
          <div className="container">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Our Journey</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Milestones that shaped our evolution into a leading interior design studio.
              </p>
            </motion.div>

            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-primary hidden md:block"></div>

              <div className="space-y-12">
                {timelineEvents.map((event, index) => (
                  <motion.div
                    key={event.year}
                    className={`flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                  >
                    <div className="md:w-1/2 mb-4 md:mb-0 md:px-8">
                      <div className="text-center md:text-right md:pr-8">
                        <div className="inline-block px-4 py-2 bg-primary text-primary-foreground rounded-full font-heading font-bold">
                          {event.year}
                        </div>
                        <h3 className="text-2xl font-heading font-semibold mt-4 mb-2">{event.title}</h3>
                        <p className="text-muted-foreground">{event.description}</p>
                      </div>
                    </div>

                    <div className="md:w-1/2 mb-4 md:mb-0 md:px-8">
                      <div className="flex justify-center md:justify-start">
                        <div className="h-4 w-4 rounded-full bg-primary border-4 border-background shadow-lg"></div>
                      </div>
                    </div>

                    <div className="md:w-1/2 md:px-8"></div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 bg-muted/50">
          <div className="container">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Meet Our Team</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
                The talented professionals behind our exceptional design solutions.
              </p>
              <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
                Our diverse team brings together expertise from architecture, design, and project management to deliver outstanding results.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={member.id}
                  className="bg-card border rounded-lg overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                >
                  <div className="h-48 bg-muted flex items-center justify-center">
                    <span className="text-muted-foreground">{member.name}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-heading font-semibold mb-1">{member.name}</h3>
                    <p className="text-primary font-medium mb-3">{member.role}</p>
                    <p className="text-muted-foreground text-sm mb-4">{member.bio}</p>

                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Experience:</span>
                        <span className="font-medium">{member.experience}</span>
                      </div>
                      <div className="text-sm">
                        <span className="text-muted-foreground">Education:</span>
                        <span className="block font-medium">{member.education}</span>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs text-muted-foreground mb-2">Specialties:</p>
                      <div className="flex flex-wrap gap-2">
                        {(member.specialties || []).map((specialty, idx) => (
                          <span key={idx} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20">
          <div className="container">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Client Testimonials</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Hear what our clients have to say about their experience with Luxe Design.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  name: 'Sarah Johnson',
                  role: 'Homeowner',
                  company: 'Manhattan Residence',
                  content: 'The team at Luxe Design transformed our outdated apartment into a modern masterpiece. Their attention to detail and creative vision exceeded all expectations.',
                  rating: 5
                },
                {
                  name: 'Michael Chen',
                  role: 'CEO',
                  company: 'Tech Innovations Inc.',
                  content: 'Our new office space has dramatically improved employee satisfaction and productivity. The design perfectly reflects our company culture.',
                  rating: 5
                },
                {
                  name: 'Emma Rodriguez',
                  role: 'Hotel Owner',
                  company: 'Boutique Hotels Group',
                  content: 'Working with Luxe Design on our hotel renovation was a game-changer. The attention to detail and creative solutions elevated our guest experience.',
                  rating: 5
                }
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  className="bg-card border rounded-lg p-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                >
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6">"{testimonial.content}"</p>
                  <div className="flex items-center">
                    <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mr-4">
                      <span className="text-muted-foreground font-medium">{testimonial.name.charAt(0)}</span>
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.role}, {testimonial.company}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  )
}

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Ready to Start Your Project?</h2>
              <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-8 text-lg">
                Join our satisfied clients and experience the Luxe Design difference. Schedule a consultation with our design experts today.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-3 bg-background text-foreground rounded-full font-medium hover:opacity-90 transition-opacity"
                >
                  Schedule Consultation
                </a>
                <a
                  href="/portfolio"
                  className="inline-flex items-center justify-center px-8 py-3 border border-background text-background rounded-full font-medium hover:bg-background/10 transition-colors"
                >
                  View Our Portfolio
                </a>
              </div>
            </motion.div>
          </div>
        </section>