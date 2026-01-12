'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Calendar, CheckCircle, AlertCircle, Clock, ChevronLeft, ChevronRight } from 'lucide-react'
import { format, addDays, startOfWeek, addWeeks, subWeeks, isSameDay } from 'date-fns'

interface BookingModalProps {
  isOpen: boolean
  onClose: () => void
}

const timeSlots = [
  '10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
]

export function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [step, setStep] = useState(1) // 1: Date/Time, 2: Details
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date())
  const [selectedTime, setSelectedTime] = useState<string | null>(null)

  const [currentMonth, setCurrentMonth] = useState(new Date())

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  // Calendar Logic
  const handleDateClick = (date: Date) => {
    setSelectedDate(date)
    setSelectedTime(null) // Reset time when date changes
  }

  const nextWeek = () => setCurrentMonth(addWeeks(currentMonth, 1))
  const prevWeek = () => setCurrentMonth(subWeeks(currentMonth, 1))

  const renderCalendarDays = () => {
    const start = startOfWeek(currentMonth)
    const days = []
    for (let i = 0; i < 7; i++) {
      const day = addDays(start, i)
      days.push(day)
    }
    return days
  }

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time)
    setStep(2) // Move to details automatically
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedDate || !selectedTime) return

    setStatus('submitting')

    const payload = {
      ...formData,
      date: format(selectedDate, 'yyyy-MM-dd'),
      message: `${formData.message} | Time: ${selectedTime}`
    }

    try {
      const response = await fetch('http://localhost:8001/api/v1/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setStatus('success')
        setTimeout(() => {
          onClose()
          setStatus('idle')
          setStep(1)
          setFormData({ name: '', email: '', phone: '', message: '' })
          setSelectedTime(null)
        }, 3000)
      } else {
        setStatus('error')
        setErrorMessage(data.message || 'Something went wrong.')
      }
    } catch (error) {
      setStatus('error')
      setErrorMessage('Failed to connect to server.')
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-4xl bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col md:flex-row h-[600px]"
          >
            {/* Left Sidebar - Summary context */}
            <div className="md:w-1/3 bg-slate-50 p-8 border-r border-slate-100 flex flex-col">
              <div className="mb-8">
                <span className="text-teal-600 font-bold uppercase tracking-wider text-xs">Monjur & Co.</span>
                <h3 className="text-2xl font-heading font-medium text-slate-900 mt-2">Design Consultation</h3>
                <div className="flex items-center gap-2 mt-4 text-slate-500 text-sm">
                   <Clock className="w-4 h-4" />
                   <span>30 min</span>
                </div>
              </div>

              {selectedDate && (
                <div className="mt-auto">
                    <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Selected Time</p>
                    <div className="text-slate-900 font-medium text-lg">
                      {format(selectedDate, 'EEEE, MMM d')}
                    </div>
                    {selectedTime && (
                       <div className="text-teal-600 font-bold text-xl">{selectedTime}</div>
                    )}
                </div>
              )}
            </div>

            {/* Right Content - Steps */}
            <div className="flex-1 p-8 overflow-y-auto relative">
               <button
                  onClick={onClose}
                  className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-slate-400 hover:text-slate-600" />
               </button>

               {status === 'success' ? (
                  <div className="h-full flex flex-col items-center justify-center text-center">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-heading font-medium text-slate-900 mb-2">Booking Confirmed!</h3>
                    <p className="text-slate-500 max-w-xs">You are scheduled for a consultation on <br/> <strong className="text-slate-900">{selectedDate ? format(selectedDate, 'MMM d') : ''} at {selectedTime}</strong>.</p>
                  </div>
               ) : (
                 <>
                   {step === 1 ? (
                     <div className="h-full flex flex-col">
                        <h4 className="text-xl font-heading mb-6">Select a Date & Time</h4>

                        {/* Weekly Calendar Strip */}
                        <div className="flex items-center justify-between mb-6">
                           <button onClick={prevWeek} className="p-1 hover:bg-slate-100 rounded"><ChevronLeft className="w-5 h-5" /></button>
                           <span className="font-medium text-slate-900">{format(currentMonth, 'MMMM yyyy')}</span>
                           <button onClick={nextWeek} className="p-1 hover:bg-slate-100 rounded"><ChevronRight className="w-5 h-5" /></button>
                        </div>

                        <div className="grid grid-cols-7 gap-2 mb-8 text-center">
                           {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                             <div key={i} className="text-xs font-semibold text-slate-400 mb-2">{d}</div>
                           ))}
                           {renderCalendarDays().map((day, i) => (
                             <button
                               key={i}
                               onClick={() => handleDateClick(day)}
                               className={`h-10 w-10 mx-auto rounded-full flex items-center justify-center text-sm transition-all ${
                                 selectedDate && isSameDay(selectedDate, day)
                                  ? 'bg-teal-600 text-white font-bold shadow-md'
                                  : 'text-slate-700 hover:bg-teal-50'
                               }`}
                             >
                               {format(day, 'd')}
                             </button>
                           ))}
                        </div>

                        {/* Time Slots */}
                        <h5 className="text-sm font-semibold text-slate-900 mb-4">Available Times</h5>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                           {timeSlots.map((time) => (
                             <button
                               key={time}
                               onClick={() => handleTimeSelect(time)}
                               className="py-2 px-4 border border-teal-200 text-teal-700 font-medium rounded hover:bg-teal-600 hover:text-white hover:border-teal-600 transition-all text-sm"
                             >
                               {time}
                             </button>
                           ))}
                        </div>
                     </div>
                   ) : (
                     <div className="h-full flex flex-col">
                        <button
                          onClick={() => setStep(1)}
                          className="flex items-center text-slate-400 hover:text-slate-600 text-sm mb-6"
                        >
                          <ChevronLeft className="w-4 h-4 mr-1" />
                          Back to Calendar
                        </button>

                        <h4 className="text-xl font-heading mb-6">Enter Details</h4>
                        <form onSubmit={handleSubmit} className="space-y-4">
                           {status === 'error' && (
                              <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm flex items-center gap-2">
                                <AlertCircle className="w-4 h-4" />
                                {errorMessage}
                              </div>
                           )}

                           <div className="space-y-2">
                              <label className="text-sm font-medium text-slate-700">Name</label>
                              <input
                                type="text" name="name" required
                                value={formData.name} onChange={handleChange}
                                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                              />
                           </div>

                           <div className="space-y-2">
                              <label className="text-sm font-medium text-slate-700">Email</label>
                              <input
                                type="email" name="email" required
                                value={formData.email} onChange={handleChange}
                                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                              />
                           </div>

                            <div className="space-y-2">
                              <label className="text-sm font-medium text-slate-700">Phone</label>
                              <input
                                type="tel" name="phone" required
                                value={formData.phone} onChange={handleChange}
                                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                              />
                           </div>

                           <div className="space-y-2">
                              <label className="text-sm font-medium text-slate-700">Notes</label>
                              <textarea
                                name="message" rows={3}
                                value={formData.message} onChange={handleChange}
                                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none resize-none"
                              />
                           </div>

                           <button
                             type="submit"
                             disabled={status === 'submitting'}
                             className="w-full py-3 bg-teal-600 text-white font-bold rounded-lg hover:bg-teal-700 transition-all mt-4"
                           >
                             {status === 'submitting' ? 'Booking...' : 'Schedule Event'}
                           </button>
                        </form>
                     </div>
                   )}
                 </>
               )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
