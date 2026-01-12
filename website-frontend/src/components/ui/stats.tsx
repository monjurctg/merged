'use client'

import { motion } from 'framer-motion'

interface StatItem {
  value: string
  label: string
}

interface StatsProps {
  stats: StatItem[]
}

export function Stats({ stats }: StatsProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <div className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-primary mb-1 sm:mb-2">
            {stat.value}
          </div>
          <div className="text-xs sm:text-sm text-muted-foreground">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  )
}