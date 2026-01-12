'use client'

import { MainLayout } from '@/components/layout/main-layout'
import { ProjectCard } from '@/components/ui/project-card'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { ChevronDown, Grid, List } from 'lucide-react'
import { getProjects, Project } from '@/lib/api'

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch projects from API
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await getProjects();
        if (response.success) {
          setProjects(response.data);
        }
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Transform API data to match existing structure
  const transformedProjects = projects.map(project => ({
    id: project.id,
    title: project.title,
    description: project.description,
    category: project.category,
    href: `/project/${project.slug}`,
    location: project.location || '',
    year: project.year || new Date().getFullYear(),
    size: '', // This would need to be added to the API or calculated
    isFeatured: project.is_featured
  }));

  const categories = ['All', ...Array.from(new Set(transformedProjects.map(p => p.category)))];

  const filteredProjects = selectedCategory === 'All'
    ? transformedProjects
    : transformedProjects.filter(project => project.category === selectedCategory);

  // Sort projects: featured first, then by year (newest first)
  const sortedProjects = [...filteredProjects].sort((a, b) => {
    if (a.isFeatured && !b.isFeatured) return -1;
    if (!a.isFeatured && b.isFeatured) return 1;
    return (b.year || 0) - (a.year || 0);
  });

  if (loading) {
    return (
      <MainLayout>
        <div className="pt-20">
          <section className="py-20 bg-muted/50">
            <div className="container">
              <div className="max-w-3xl mx-auto text-center">
                <motion.h1
                  className="text-4xl md:text-5xl font-heading font-bold mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  Our Portfolio
                </motion.h1>
                <motion.p
                  className="text-xl text-muted-foreground mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  Loading projects...
                </motion.p>
              </div>
            </div>
          </section>
        </div>
      </MainLayout>
    );
  }

  // ... rest of the existing component code remains the same
}