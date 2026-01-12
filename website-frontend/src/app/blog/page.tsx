'use client'

import { MainLayout } from '@/components/layout/main-layout'
import { motion } from 'framer-motion'

export default function BlogPage() {
  const blogPosts = [
    {
      title: '10 Timeless Design Trends for 2024',
      excerpt: 'Discover the enduring design elements that continue to shape modern interiors and will remain relevant for years to come.',
      date: 'March 15, 2024',
      category: 'Design Trends',
      author: 'Alexandra Morgan',
      readTime: '5 min read',
    },
    {
      title: 'The Psychology of Color in Interior Design',
      excerpt: 'How color choices can influence mood, behavior, and the overall atmosphere of your living or working space.',
      date: 'February 28, 2024',
      category: 'Design Theory',
      author: 'James Richardson',
      readTime: '7 min read',
    },
    {
      title: 'Sustainable Luxury: Eco-Friendly Design Solutions',
      excerpt: 'Explore how sustainable practices can be seamlessly integrated into high-end interior design without compromising on style.',
      date: 'February 12, 2024',
      category: 'Sustainability',
      author: 'Sophia Chen',
      readTime: '6 min read',
    },
    {
      title: 'Maximizing Small Spaces: Smart Design Solutions',
      excerpt: 'Innovative approaches to make the most of compact living areas while maintaining elegance and functionality.',
      date: 'January 30, 2024',
      category: 'Space Planning',
      author: 'Alexandra Morgan',
      readTime: '4 min read',
    },
    {
      title: 'The Art of Mixing Textures in Interior Design',
      excerpt: 'Learn how to layer different textures to create depth, interest, and visual harmony in your interior spaces.',
      date: 'January 18, 2024',
      category: 'Design Elements',
      author: 'James Richardson',
      readTime: '5 min read',
    },
    {
      title: 'Lighting Design: Setting the Perfect Mood',
      excerpt: 'Essential principles for creating layered lighting schemes that enhance both aesthetics and functionality.',
      date: 'January 5, 2024',
      category: 'Lighting',
      author: 'Sophia Chen',
      readTime: '6 min read',
    },
  ]

  const categories = ['All', 'Design Trends', 'Design Theory', 'Sustainability', 'Space Planning', 'Design Elements', 'Lighting']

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
                Design Insights
              </motion.h1>
              <motion.p
                className="text-xl text-muted-foreground mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Expert perspectives on luxury interior design, trends, and inspiration.
              </motion.p>
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-8 border-b">
          <div className="container">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-6 py-2 rounded-full font-medium transition-colors ${
                    category === 'All'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted hover:bg-muted/80'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Posts */}
        <section className="py-20">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <motion.div
                  key={post.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="bg-card border rounded-lg overflow-hidden h-full flex flex-col">
                    <div className="h-48 bg-muted"></div>
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex justify-between items-center mb-3">
                        <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                          {post.category}
                        </span>
                        <span className="text-sm text-muted-foreground">{post.readTime}</span>
                      </div>
                      <h3 className="text-xl font-heading font-semibold mb-3">{post.title}</h3>
                      <p className="text-muted-foreground mb-4 flex-grow">{post.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">{post.author}</p>
                          <p className="text-sm text-muted-foreground">{post.date}</p>
                        </div>
                        <a
                          href="#"
                          className="text-primary font-medium hover:underline"
                        >
                          Read more
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-20 bg-muted/50">
          <div className="container">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl font-heading font-bold mb-4">Stay Inspired</h2>
              <p className="text-muted-foreground mb-8">
                Subscribe to our newsletter for the latest design insights, project reveals, and industry trends.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="flex-grow px-4 py-3 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  )
}