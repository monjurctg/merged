'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { Sparkles, X } from 'lucide-react'

export function AIWidget() {
  const [isOpen, setIsOpen] = useState(false)

  // This is a placeholder for future AI integration
  // In a real implementation, this would connect to an AI service

  return (
    <>
      {/* Floating AI Button */}
      <motion.div
        className="fixed bottom-6 left-6 z-50"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1 }}
      >
        <Button
          size="icon"
          className="h-14 w-14 rounded-full shadow-lg bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
          onClick={() => setIsOpen(true)}
        >
          <Sparkles className="h-6 w-6 text-white" />
        </Button>
      </motion.div>

      {/* AI Chat Modal */}
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-end p-4 md:items-center md:justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsOpen(false)}
          />

          {/* Chat Window */}
          <motion.div
            className="relative bg-card border rounded-lg shadow-xl w-full max-w-md h-[70vh] md:h-[80vh] flex flex-col"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center">
                <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center mr-3">
                  <Sparkles className="h-4 w-4 text-white" />
                </div>
                <h3 className="font-heading font-semibold">Design Assistant</h3>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Chat Body */}
            <div className="flex-grow p-4 overflow-y-auto">
              <div className="space-y-4">
                <div className="flex">
                  <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center mr-3 flex-shrink-0">
                    <Sparkles className="h-4 w-4 text-white" />
                  </div>
                  <div className="bg-muted rounded-lg p-4">
                    <p className="text-sm">
                      Hello! I'm your AI Design Assistant. I can help you explore design ideas,
                      suggest materials, and answer questions about our services. How can I help you today?
                    </p>
                  </div>
                </div>

                <div className="flex justify-end">
                  <div className="bg-primary text-primary-foreground rounded-lg p-4 max-w-[80%]">
                    <p className="text-sm">
                      {/* This would be where user messages appear */}
                      &nbsp;
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Input Area */}
            <div className="p-4 border-t">
              <div className="flex">
                <input
                  type="text"
                  placeholder="Ask about design ideas, materials, or services..."
                  className="flex-grow px-4 py-2 border border-input rounded-l-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                  disabled
                />
                <Button
                  className="rounded-l-none"
                  disabled
                >
                  Send
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2 text-center">
                AI assistant coming soon. This is a placeholder for future functionality.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  )
}