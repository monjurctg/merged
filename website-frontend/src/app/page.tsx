'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { MainLayout } from '@/components/layout/main-layout'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, ChevronRight, Play, Users, Award, Target, Lightbulb, Home, Building, Store, Hotel, Star, CheckCircle, ArrowDown, ArrowRight, X } from 'lucide-react'

import { BookingModal } from '@/components/booking-modal'
import { getProjects, getServices, getTestimonials, Project, Service, Testimonial } from '@/lib/api'

// Gallery Data
const galleryCategories = [
  { id: 'all', label: 'All Spaces' },
  { id: 'living', label: 'Living Room' },
  { id: 'bedroom', label: 'Bedroom' },
  { id: 'dining', label: 'Dining' },
  { id: 'kitchen', label: 'Kitchen' },
  { id: 'commercial', label: 'Commercial' },
];

const galleryImages = [
  { id: 1, category: 'living', src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Modern Living' },
  { id: 2, category: 'bedroom', src: 'https://images.unsplash.com/photo-1616594039964-40891a904d0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Serene Bedroom' },
  { id: 3, category: 'dining', src: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Elegant Dining' },
  { id: 4, category: 'kitchen', src: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Chef Kitchen' },
  { id: 5, category: 'living', src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Luxury Lounge' },
  { id: 6, category: 'commercial', src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', title: 'Office Space' },
];

const GallerySection = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const filteredImages = activeCategory === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <section className="py-32 bg-white border-t border-slate-100">
      <div className="container">
        <div className="text-center mb-16">
          <span className="text-teal-600 font-semibold tracking-widest uppercase text-sm mb-2 block">Our Work</span>
          <h2 className="text-4xl md:text-5xl font-heading text-slate-900 mb-8">Curated Gallery</h2>

          <div className="flex flex-wrap justify-center gap-4">
            {galleryCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat.id
                    ? 'bg-teal-600 text-white shadow-lg shadow-teal-900/20'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode='popLayout'>
            {filteredImages.map((img) => (
              <motion.div
                layout
                key={img.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                className="group relative cursor-zoom-in overflow-hidden rounded-sm"
                onClick={() => setLightboxImage(img.src)}
              >
                <div className="aspect-[4/3]">
                  <img
                    src={img.src}
                    alt={img.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
                  <div className="absolute bottom-0 left-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                     <span className="bg-white/90 backdrop-blur px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-900">
                        View Project
                     </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setLightboxImage(null)}
          >
            <button
              className="absolute top-8 right-8 text-white hover:text-teal-400"
              onClick={() => setLightboxImage(null)}
            >
              <X className="w-10 h-10" />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              src={lightboxImage}
              alt="Preview"
              className="max-w-full max-h-[90vh] object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default function HomePage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    // Force video playback
    if (videoRef.current) {
        videoRef.current.play().catch(error => {
            console.log("Video autoplay failed:", error);
        });
    }
  }, []);

  const stats = [
    { value: '550+', label: 'Successful Projects', icon: <CheckCircle className="w-6 h-6" /> },
    { value: '15', label: 'Years of Experience', icon: <Award className="w-6 h-6" /> },
    { value: '400+', label: 'Satisfied Clients', icon: <Users className="w-6 h-6 text-teal-600" /> },
    { value: '1st', label: 'ISO Certified Interior Brand', icon: <Star className="w-6 h-6 text-teal-600" /> },
  ]

  const clients = [
    { name: 'Petro Bangla', logo: 'https://spcdn.shortpixel.ai/spio/ret_img,q_cdnize,to_webp,s_webp/bdinterior.com/wp-content/uploads/2025/08/Petro-Bangla.png' },
    { name: 'Brac', logo: 'https://spcdn.shortpixel.ai/spio/ret_img,q_cdnize,to_webp,s_webp/bdinterior.com/wp-content/uploads/2025/08/Brac.png' },
    { name: 'Hero', logo: 'https://spcdn.shortpixel.ai/spio/ret_img,q_cdnize,to_webp,s_webp/bdinterior.com/wp-content/uploads/2025/08/Hero.png' },
    { name: 'Presidents Guard Regiment', logo: 'https://spcdn.shortpixel.ai/spio/ret_img,q_cdnize,to_webp,s_webp/bdinterior.com/wp-content/uploads/2025/08/presidents-guard-regiment.webp' },
    { name: 'BD Army', logo: 'https://spcdn.shortpixel.ai/spio/ret_img,q_cdnize,to_webp,s_webp/bdinterior.com/wp-content/uploads/2025/08/BD-Army.png' },
    { name: 'Sinohydro', logo: 'https://spcdn.shortpixel.ai/spio/ret_img,q_cdnize,to_webp,s_webp/bdinterior.com/wp-content/uploads/2025/08/Sinohydro.png' },
    { name: 'BAT', logo: 'https://spcdn.shortpixel.ai/spio/ret_img,q_cdnize,to_webp,s_webp/bdinterior.com/wp-content/uploads/2025/08/BAT.png' },
    { name: 'ICA', logo: 'https://spcdn.shortpixel.ai/spio/ret_img,q_cdnize,to_webp,s_webp/bdinterior.com/wp-content/uploads/2025/08/ICA-1.png' },
    { name: 'KSRM', logo: 'https://spcdn.shortpixel.ai/spio/ret_img,q_cdnize,to_webp,s_webp/bdinterior.com/wp-content/uploads/2025/08/KSRM.png' },
    { name: 'Lab Aid', logo: 'https://spcdn.shortpixel.ai/spio/ret_img,q_cdnize,to_webp,s_webp/bdinterior.com/wp-content/uploads/2025/08/Lab-Aid.png' },
    { name: 'Nitol Niloy', logo: 'https://spcdn.shortpixel.ai/spio/ret_img,q_cdnize,to_webp,s_webp/bdinterior.com/wp-content/uploads/2025/08/Nitol-Niloy.png' },
    { name: 'Plan', logo: 'https://spcdn.shortpixel.ai/spio/ret_img,q_cdnize,to_webp,s_webp/bdinterior.com/wp-content/uploads/2025/08/Plan.png' },
  ]

  // Form state for estimate calculator
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    propertyType: 'home',
    size: '',
    rooms: [] as string[],
    package: 'standard'
  })

  const [result, setResult] = useState<number | null>(null)
  const [isCalculating, setIsCalculating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Multi-step form state
  const [currentStep, setCurrentStep] = useState(1)
  const [multiStepFormData, setMultiStepFormData] = useState({
    size: '',
    readyFlat: '',
    rooms: {
      'Living Room': 0,
      'Kitchen': 0,
      'Bedroom': 0,
      'Bathroom': 0,
      'Dining': 0,
      'Foyer & Lobby': 0,
      'Family Living': 0
    } as Record<string, number>,
    roomFeatures: {} as Record<string, string[]>,
    package: 'package_1756276043647', // Standard
    fullName: '',
    email: '',
    countryCode: '+880',
    phoneNumber: '',
    location: '',
    smsUpdates: false
  })

  // Add state for API data
  const [projects, setProjects] = useState<Project[]>([])
  const [services, setServices] = useState<Service[]>([])
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsRes, servicesRes, testimonialsRes] = await Promise.all([
          getProjects(),
          getServices(),
          getTestimonials()
        ])

        if (projectsRes.success) {
          setProjects(projectsRes.data)
        }
        if (servicesRes.success) {
          setServices(servicesRes.data)
        }
        if (testimonialsRes.success) {
          setTestimonials(testimonialsRes.data)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Handle checkbox changes for rooms
  const handleRoomChange = (room: string) => {
    setFormData(prev => {
      const newRooms = prev.rooms.includes(room)
        ? prev.rooms.filter(r => r !== room)
        : [...prev.rooms, room]
      return {
        ...prev,
        rooms: newRooms
      }
    })
  }

  // Handle multi-step form input changes
  const handleMultiStepInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target

    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked
      setMultiStepFormData(prev => ({
        ...prev,
        [name]: checked
      }))
    } else {
      setMultiStepFormData(prev => ({
        ...prev,
        [name]: value
      }))
    }
  }

  // Handle room counter changes
  const handleRoomCountChange = (room: string, delta: number) => {
    setMultiStepFormData(prev => ({
      ...prev,
      rooms: {
        ...prev.rooms,
        [room]: Math.max(0, (prev.rooms[room] || 0) + delta)
      }
    }))
  }

  // Handle room feature selection
  const handleFeatureChange = (roomKey: string, featureValue: string, checked: boolean) => {
    setMultiStepFormData(prev => {
      const currentFeatures = prev.roomFeatures[roomKey] || []

      let newFeatures
      if (checked) {
        newFeatures = [...currentFeatures, featureValue]
      } else {
        newFeatures = currentFeatures.filter(f => f !== featureValue)
      }

      return {
        ...prev,
        roomFeatures: {
          ...prev.roomFeatures,
          [roomKey]: newFeatures
        }
      }
    })
  }

  // Navigation functions
  const goToNextStep = () => {
    if (currentStep < 6) {
      setCurrentStep(currentStep + 1)
    }
  }

  const goToPrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  // Calculate estimate using Laravel backend API
  const calculateEstimate = async () => {
    setIsCalculating(true)
    setError(null)

    try {
      // Prepare rooms data for API
      const selectedRooms = Object.entries(multiStepFormData.rooms)
        .filter(([_, count]) => count > 0)
        .map(([room]) => room)

      // Map frontend package values to backend expected values
      const packageMap: Record<string, string> = {
        'package_1756276043647': 'standard',
        'package_1756276069222': 'premium',
        'package_1756276096854': 'luxury'
      };

      const response = await fetch('http://localhost:8001/api/v1/estimate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          property_type: 'home',
          size: parseFloat(multiStepFormData.size) || 0,
          rooms: selectedRooms,
          package: packageMap[multiStepFormData.package] || 'standard'
        })
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setResult(data.data.estimate)
        setCurrentStep(6) // Go to finish step
      } else {
        setError(data.message || 'Failed to calculate estimate')
      }
    } catch (err) {
      setError('Failed to connect to the server. Please try again.')
      console.error('Estimate calculation error:', err)
    } finally {
      setIsCalculating(false)
    }
  }

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    calculateEstimate()
  }

  // Reset form
  const resetForm = () => {
    setResult(null)
    setError(null)
    setFormData({
      name: '',
      email: '',
      phone: '',
      propertyType: 'home',
      size: '',
      rooms: [],
      package: 'standard'
    })
  }

  // Reset multi-step form
  const resetMultiStepForm = () => {
    setResult(null)
    setCurrentStep(1)
    setMultiStepFormData({
      size: '',
      readyFlat: '',
      rooms: {
        'Living Room': 0,
        'Kitchen': 0,
        'Bedroom': 0,
        'Bathroom': 0,
        'Dining': 0,
        'Foyer & Lobby': 0,
        'Family Living': 0
      },
      roomFeatures: {},
      package: 'package_1756276043647',
      fullName: '',
      email: '',
      countryCode: '+880',
      phoneNumber: '',
      location: '',
      smsUpdates: false
    })
  }

  // Render progress bar
  const renderProgressBar = () => (
    <div className="nqg-progress-bar">
      {[1, 2, 3, 4, 5, 6].map(step => (
        <div
          key={step}
          className={`nqg-progress-bar-step ${currentStep >= step ? 'active' : ''}`}
          data-step={step}
        >
          <div className="nqg-step-indicator">{step === 6 ? '✓' : step}</div>
          <div className="nqg-step-label">
            {step === 1 && 'Welcome'}
            {step === 2 && 'Size & Rooms'}
            {step === 3 && 'Add-ons'}
            {step === 4 && 'Package'}
            {step === 5 && 'Details'}
            {step === 6 && 'Finish'}
          </div>
        </div>
      ))}
    </div>
  )

  // Render step content
  const renderStepContent = () => {
    switch (currentStep) {
      case 1: // Welcome
        return (
          <div className="nqg-step active" id="nqg-step-1">
            <div className="nqg-card nqg-welcome-card">
              <img
                width="200"
                height="140"
                src="https://spcdn.shortpixel.ai/spio/ret_img,q_cdnize,to_webp,s_webp/bdinterior.com/wp-content/uploads/2025/09/css-home-new-200x140-1.png"
                alt="Full Home Interior"
                className="nqg-icon"
              />
              <h2 className="cch_heading">Full Home</h2>
              <p className="nqg-step-description">Get an approximate costing for your full home interiors in just a few steps.</p>
              <button
                type="button"
                className="nqg-next-step nqg-btn"
                onClick={goToNextStep}
              >
                Get Started
              </button>
            </div>
          </div>
        )

      case 2: // Size & Rooms
        return (
          <div className="nqg-step" id="nqg-step-2">
            <p className="nqg-step-description">Tell us about your home to get a more accurate estimate.</p>

            <div className="nqg-sqft-selector">
              <h4 className="home-size-title">Select Home Size</h4>
              <select
                name="size"
                id="nqg-sqft-range-select"
                className="nqg-select"
                value={multiStepFormData.size}
                onChange={handleMultiStepInputChange}
              >
                <option value="">-- Select a size --</option>
                <option value="1100">1000 - 1200 sft</option>
                <option value="1350">1200 - 1500 sft</option>
                <option value="1650">1500 - 1800 sft</option>
                <option value="2000">1800 - 2200 sft</option>
                <option value="2400">2200 - 2600 sft</option>
                <option value="2800">2600 - 3000 sft</option>
                <option value="3500">Above 3000 sft</option>
              </select>
            </div>

            <div className="nqg-ready-flat-selector">
              <h4 className="flat-status-title">Select Flat Status <span style={{ color: 'red' }}>*</span></h4>
              <div className="nqg-choice-buttons">
                <label>
                  <input
                    type="radio"
                    name="readyFlat"
                    value="Yes"
                    checked={multiStepFormData.readyFlat === 'Yes'}
                    onChange={handleMultiStepInputChange}
                    required
                  />
                  <span>✅ Ready for Interior</span>
                </label>
                <label>
                  <input
                    type="radio"
                    name="readyFlat"
                    value="No"
                    checked={multiStepFormData.readyFlat === 'No'}
                    onChange={handleMultiStepInputChange}
                  />
                  <span>❌ Not Ready</span>
                </label>
                <label>
                  <input
                    type="radio"
                    name="readyFlat"
                    value="Under Construction"
                    checked={multiStepFormData.readyFlat === 'Under Construction'}
                    onChange={handleMultiStepInputChange}
                  />
                  <span>🏗️ Under Construction</span>
                </label>
              </div>
            </div>

            <div className="nqg-room-selectors">
              <h4 className="select-rooms-title">Select Rooms</h4>
              {Object.entries(multiStepFormData.rooms).map(([roomName, count]) => (
                <div key={roomName} className="nqg-room-item" data-room-key={`room_${roomName.replace(/\s+/g, '_')}`}>
                  <label>{roomName}</label>
                  <div className="nqg-counter">
                    <button
                      type="button"
                      className="minus"
                      onClick={() => handleRoomCountChange(roomName, -1)}
                      disabled={count <= 0}
                    >
                      -
                    </button>
                    <span className="count">{count}</span>
                    <button
                      type="button"
                      className="plus"
                      onClick={() => handleRoomCountChange(roomName, 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="nqg-navigation">
              <button
                type="button"
                className="nqg-back-step nqg-btn nqg-btn-back"
                onClick={goToPrevStep}
              >
                Back
              </button>
              <button
                type="button"
                className="nqg-next-step nqg-btn"
                onClick={goToNextStep}
                disabled={!multiStepFormData.size || !multiStepFormData.readyFlat}
              >
                Next
              </button>
            </div>
          </div>
        )

      case 3: // Add-ons
        return (
          <div className="nqg-step" id="nqg-step-3">
            <h3>Select Add-on(Design/Work Options)</h3>
            <p className="nqg-step-description">Customize your design with our available add-on options.</p>

            <div id="nqg-room-features-section">
              {Object.entries(multiStepFormData.rooms)
                .filter(([_, count]) => count > 0)
                .map(([roomName, _]) => {
                  const roomKey = `room_${roomName.replace(/\s+/g, '_')}`;

                  // Define features for each room type
                  const roomFeatures = {
                    'Living Room': [
                      { value: 'feature_1756969799601', name: 'Wooden Ceiling with Lighting', price: 40000 },
                      { value: 'feature_1759558209851', name: 'TV Unit', price: 50000 },
                      { value: 'feature_1759558218807', name: 'Folding/Sliding Door', price: 100000 },
                      { value: 'feature_1759558234591', name: 'Showpices Unit', price: 25000 },
                      { value: 'feature_1759558244075', name: 'Wall Panelling', price: 25000 },
                      { value: 'feature_1759558264231', name: 'Wall Paint', price: 15000 }
                    ],
                    'Kitchen': [
                      { value: 'feature_1756969826054', name: 'Kitchen Cabinet', price: 140000 },
                      { value: 'feature_1759558425075', name: 'Kitchen Acceariaes', price: 40000 }
                    ],
                    'Bedroom': [
                      { value: 'feature_1756969849573', name: 'Wooden Ceiling with Lighting', price: 40000 },
                      { value: 'feature_1756969855277', name: 'Wall Cabinet with Dressing', price: 90000 },
                      { value: 'feature_1756969860373', name: 'Study Unit', price: 25000 },
                      { value: 'feature_1759558563256', name: 'Bed Head Panel', price: 30000 },
                      { value: 'feature_1759558571473', name: 'Wall Paint', price: 10000 },
                      { value: 'feature_1759561119947', name: 'Skim Paint/Wall Paper', price: 20000 }
                    ],
                    'Bathroom': [
                      { value: 'feature_1756969867077', name: 'Basin Cabinet with Mirror', price: 25000 },
                      { value: 'feature_1756969876532', name: 'Shower enclouser', price: 30000 }
                    ],
                    'Dining': [
                      { value: 'feature_1756969882484', name: 'Wooden Ceiling with Lighting', price: 40000 },
                      { value: 'feature_1756969891380', name: 'Dinner Wagon', price: 100000 },
                      { value: 'feature_1756969896508', name: 'Wall Panelling', price: 30000 },
                      { value: 'feature_1759558841702', name: 'Skim Paint/Wall Paper', price: 20000 },
                      { value: 'feature_1759558872982', name: 'Basin Unit Cabinet', price: 30000 },
                      { value: 'feature_1759558936971', name: 'Wall Paint', price: 15000 }
                    ],
                    'Foyer & Lobby': [
                      { value: 'feature_1759559029535', name: 'Wooden Ceiling with Lighting', price: 20000 },
                      { value: 'feature_1759559049451', name: 'Shoe Rack with Showpieces Unit', price: 40000 },
                      { value: 'feature_1759559060967', name: 'Wall Panelling', price: 20000 },
                      { value: 'feature_1759559074943', name: 'Wall Paint', price: 10000 }
                    ],
                    'Family Living': [
                      { value: 'feature_1759560992863', name: 'Wooden Ceiling with Lighting', price: 25000 },
                      { value: 'feature_1759561001351', name: 'TV Unit', price: 30000 },
                      { value: 'feature_1759561015147', name: 'Wall Panelling', price: 25000 },
                      { value: 'feature_1759561050231', name: 'Raised Wooden Floor', price: 40000 },
                      { value: 'feature_1759561082203', name: 'Wall Paint', price: 10000 }
                    ]
                  }[roomName] || [];

                  return (
                    <div
                      key={roomKey}
                      className="nqg-room-features-container"
                      data-room-key={roomKey}
                      style={{ display: 'block' }}
                    >
                      <h4>Add-ons for {roomName}</h4>
                      <div className="nqg-features-grid">
                        {roomFeatures.map(feature => (
                          <label key={feature.value} className="nqg-feature-item">
                            <input
                              type="checkbox"
                              name={`room_features[${roomKey}][]`}
                              value={feature.value}
                              data-feature-price={feature.price}
                              checked={(multiStepFormData.roomFeatures[roomKey] || []).includes(feature.value)}
                              onChange={(e) => handleFeatureChange(roomKey, feature.value, e.target.checked)}
                            />
                            <span className="nqg-feature-name">{feature.name}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  );
                })}
            </div>

            <div className="nqg-navigation">
              <button
                type="button"
                className="nqg-back-step nqg-btn nqg-btn-back"
                onClick={goToPrevStep}
              >
                Back
              </button>
              <button
                type="button"
                className="nqg-next-step nqg-btn"
                onClick={goToNextStep}
              >
                Next
              </button>
            </div>
          </div>
        )

      case 4: // Package
        return (
          <div className="nqg-step" id="nqg-step-4">
            <h2>Pick your package</h2>
            <p className="nqg-step-description">We have packages for every budget and style preference.</p>

            <div className="nqg-package-grid">
              <label className="nqg-package-card">
                <input
                  type="radio"
                  name="package"
                  value="package_1756276043647"
                  checked={multiStepFormData.package === 'package_1756276043647'}
                  onChange={handleMultiStepInputChange}
                  required
                />
                <div className="nqg-package-content">
                  <h4>Standard</h4>
                  <p>A range of essential home interior solutions that's perfect for all your needs.</p>
                  <img
                    width="2560"
                    height="1711"
                    src="https://spcdn.shortpixel.ai/spio/ret_img,q_cdnize,to_webp,s_webp/bdinterior.com/wp-content/uploads/2025/10/standard-scaled.webp"
                    alt="Standard"
                    className="nqg-package-img"
                  />
                  <ul>
                    <li><span className="check-icon">&#10003;</span> Affordable pricing</li>
                    <li><span className="check-icon">&#10003;</span> Convenient designs</li>
                    <li><span className="check-icon">&#10003;</span> Basic accessories</li>
                  </ul>
                </div>
              </label>

              <label className="nqg-package-card">
                <input
                  type="radio"
                  name="package"
                  value="package_1756276069222"
                  checked={multiStepFormData.package === 'package_1756276069222'}
                  onChange={handleMultiStepInputChange}
                />
                <div className="nqg-package-content">
                  <h4>Superio</h4>
                  <p>Superior home interior solutions that will take your interiors to the next level.</p>
                  <img
                    width="2560"
                    height="1710"
                    src="https://spcdn.shortpixel.ai/spio/ret_img,q_cdnize,to_webp,s_webp/bdinterior.com/wp-content/uploads/2025/10/superio-scaled.webp"
                    alt="Superio"
                    className="nqg-package-img"
                  />
                  <ul>
                    <li><span className="check-icon">&#10003;</span> Mid-range pricing</li>
                    <li><span className="check-icon">&#10003;</span> Premium designs</li>
                    <li><span className="check-icon">&#10003;</span> Wide range of accessories</li>
                  </ul>
                </div>
              </label>

              <label className="nqg-package-card">
                <input
                  type="radio"
                  name="package"
                  value="package_1756276096854"
                  checked={multiStepFormData.package === 'package_1756276096854'}
                  onChange={handleMultiStepInputChange}
                />
                <div className="nqg-package-content">
                  <h4>Signature</h4>
                  <p>Super premium solutions that will take your home to the premium level.</p>
                  <img
                    width="2560"
                    height="1710"
                    src="https://spcdn.shortpixel.ai/spio/ret_img,q_cdnize,to_webp,s_webp/bdinterior.com/wp-content/uploads/2025/10/signature-scaled.webp"
                    alt="Signature"
                    className="nqg-package-img"
                  />
                  <ul>
                    <li><span className="check-icon">&#10003;</span> High-range pricing</li>
                    <li><span className="check-icon">&#10003;</span> The state-of-art designs</li>
                    <li><span className="check-icon">&#10003;</span> Rich range of accessories</li>
                  </ul>
                </div>
              </label>
            </div>

            <div className="nqg-navigation">
              <button
                type="button"
                className="nqg-back-step nqg-btn nqg-btn-back"
                onClick={goToPrevStep}
              >
                Back
              </button>
              <button
                type="button"
                className="nqg-next-step nqg-btn"
                onClick={goToNextStep}
              >
                Next
              </button>
            </div>
          </div>
        )

      case 5: // Details
        return (
          <div className="nqg-step" id="nqg-step-5">
            <h2>Your Estimate Is Almost Ready</h2>
            <p className="nqg-step-description">Provide your contact details to see the final estimate.</p>

            <div className="nqg-card">
              <input
                type="text"
                name="fullName"
                placeholder="Name"
                value={multiStepFormData.fullName}
                onChange={handleMultiStepInputChange}
                required
              />
              <input
                type="email"
                name="email"
                className="nqg_email_address"
                placeholder="Email ID"
                value={multiStepFormData.email}
                onChange={handleMultiStepInputChange}
                required
              />

              <div className="nqg-phone-field-wrapper">
                <select
                  name="countryCode"
                  className="nqg-country-code-select nqg-select"
                  value={multiStepFormData.countryCode}
                  onChange={handleMultiStepInputChange}
                >
                  <option value="+880" selected>BD +880</option>
                  <option value="+966">SA +966</option>
                  <option value="+971">AE +971</option>
                  <option value="+968">OM +968</option>
                  <option value="+974">QA +974</option>
                  <option value="+965">KW +965</option>
                  <option value="+60">MY +60</option>
                  <option value="+65">SG +65</option>
                  <option value="+1">US +1</option>
                  <option value="+44">UK +44</option>
                  <option value="+39">IT +39</option>
                  <option value="+1">CA +1</option>
                  <option value="+61">AU +61</option>
                  <option value="+91">IN +91</option>
                </select>
                <input
                  type="tel"
                  name="phoneNumber"
                  className="nqg_phone_numbr"
                  placeholder="Phone number"
                  value={multiStepFormData.phoneNumber}
                  onChange={handleMultiStepInputChange}
                  required
                />
              </div>

              <p className="nqg-phone-notice">We may contact you to follow up.</p>

              <input
                type="text"
                name="location"
                placeholder="Location"
                value={multiStepFormData.location}
                onChange={handleMultiStepInputChange}
                required
              />

              <label className="sms-checkbox">
                <input
                  type="checkbox"
                  name="smsUpdates"
                  value="1"
                  checked={multiStepFormData.smsUpdates}
                  onChange={handleMultiStepInputChange}
                />
                Send me updates via SMS
              </label>

              <button
                type="button"
                id="nqg-send-sms-btn"
                className="nqg-btn"
                onClick={calculateEstimate}
              >
                Show Me Total Cost
              </button>
            </div>

            <div className="nqg-navigation">
              <button
                type="button"
                className="nqg-back-step nqg-btn nqg-btn-back"
                onClick={goToPrevStep}
              >
                Back
              </button>
            </div>
          </div>
        )

      case 6: // Finish
        return (
          <div className="nqg-step" id="nqg-step-6">
            <h2>Your Final Estimate</h2>
            <p className="nqg-step-description">Thank you! Here is your personalized estimate.</p>

            <div className="nqg-summary-card">
              <div className="nqg-final-price-wrapper">
                <span className="nqg-final-price-label">Total Estimated Cost</span>
                <strong id="nqg-final-cost">
                  ৳ {result ? result.toLocaleString() : '0'}
                </strong>
              </div>

              <div className="nqg-summary-grid">
                <div id="nqg-summary-selections">
                  {/* Summary details would go here */}
                </div>

                <div className="nqg-summary-cta">
                  <p>Have questions? Talk to our expert.</p>
                  <a href="tel:+8801406252685" className="nqg-btn nqg-btn-call">
                    <span className="dashicons dashicons-phone" style={{ verticalAlign: 'middle', marginRight: '5px' }}></span>
                    Call Now
                  </a>
                </div>
              </div>
            </div>

            <div className="nqg-navigation">
              <button
                type="button"
                className="nqg-back-step nqg-btn nqg-btn-back"
                onClick={resetMultiStepForm}
              >
                Calculate Again
              </button>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <MainLayout>
      {/* Hero Section - Refined for "Smart" Look */}
      <section className="relative h-screen min-h-[800px] flex items-center overflow-hidden bg-black text-white">
        {/* Background implementation */}
        <div className="absolute inset-0 z-0">
             <div className="absolute inset-0 bg-black/40 z-10"></div>
             <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10"></div>
             <video
               ref={videoRef}
               autoPlay
               loop
               muted
               playsInline
               poster="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop"
               className="w-full h-full object-cover"
             >
               <source src="https://cdn.coverr.co/videos/coverr-interior-design-living-room-2632/1080p.mp4" type="video/mp4" />
             </video>
        </div>

        <div className="container relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
             <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
             >
               <div className="flex items-center gap-4 mb-6">
                 <div className="h-[1px] w-12 bg-teal-500"></div>
                 <span className="text-teal-400 uppercase tracking-[0.2em] text-sm font-medium">Est. 2010</span>
               </div>

               <h1 className="text-5xl md:text-7xl font-heading font-medium leading-[1.1] mb-8">
                 Smart Living, <br />
                 <span className="text-teal-400 italic font-serif">Artfully</span> Crafted.
               </h1>

               <p className="text-xl md:text-2xl text-slate-200 font-light max-w-lg mb-12 leading-relaxed">
                 We transform spaces into intelligent, aesthetic masterpieces. Experience the perfect blend of luxury and functionality.
               </p>

               <div className="flex flex-col sm:flex-row gap-6">
                 <Link
                   href="/portfolio"
                   className="group relative px-8 py-4 bg-teal-600 text-white overflow-hidden transition-all hover:bg-teal-700"
                 >
                   <span className="relative z-10 font-medium tracking-wide">EXPLORE PROJECTS</span>
                   <div className="absolute inset-0 h-full w-full scale-0 rounded transition-all duration-300 group-hover:scale-100 group-hover:bg-teal-700/50"></div>
                 </Link>

                 <button
                   onClick={() => setIsBookingOpen(true)}
                   className="group relative px-8 py-4 border border-teal-500/30 bg-teal-900/20 backdrop-blur-sm text-white overflow-hidden transition-all hover:bg-teal-900/40 hover:border-teal-500/50"
                 >
                   <div className="flex items-center gap-3 relative z-10">
                      <Calendar className="w-5 h-5 text-teal-400" />
                      <span className="font-medium tracking-wide">BOOK CONSULTATION</span>
                   </div>
                 </button>
               </div>
             </motion.div>
          </div>
        </div>
      </section>

        {/* Ongoing Projects Section (New) */}
        <section className="py-32 bg-white">
           <div className="container">
              <div className="flex justify-between items-end mb-16">
                 <div>
                    <span className="text-teal-600 font-semibold tracking-widest uppercase text-sm mb-2 block">In Progress</span>
                    <h2 className="text-4xl md:text-5xl font-heading text-slate-900">Ongoing Masterpieces</h2>
                 </div>
                 <div className="hidden md:block w-1/3 h-[1px] bg-slate-200 mb-4"></div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                 {[1, 2, 3].map((item) => (
                    <motion.div
                      key={item}
                      className="group relative"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: item * 0.1 }}
                    >
                       <div className="aspect-[4/5] overflow-hidden bg-slate-100 relative">
                          <img
                            src={`https://images.unsplash.com/photo-${item === 1 ? '1600607687939-ce8a6c25118c' : item === 2 ? '1600566753190-17f0baa2a6c3' : '1600585154340-be6161a56a0c'}?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80`}
                            alt="Ongoing Project"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
                          />
                          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-4 py-1 text-xs font-bold uppercase tracking-wider text-teal-800">
                             Work in Progress
                          </div>
                          <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
                       </div>
                       <div className="mt-6">
                          <h3 className="text-2xl font-heading text-slate-900 mb-1 group-hover:text-teal-600 transition-colors">Residence {item}0{item}</h3>
                          <p className="text-slate-500 text-sm">Gulshan Avenue, Dhaka</p>
                       </div>
                    </motion.div>
                 ))}
              </div>
           </div>
        </section>

        {/* Latest Projects Section (Refactored Featured) */}
        <section className="py-32 bg-slate-50">
          <div className="container">
            <div className="flex flex-col md:flex-row justify-between items-end mb-20">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-sm font-semibold tracking-widest text-teal-600 uppercase mb-4 block">Portfolio</span>
                <h2 className="text-4xl md:text-6xl font-heading font-medium text-slate-900">Latest Completed Works</h2>
              </motion.div>

              <div className="hidden md:block">
                 <Link
                  href="/portfolio"
                  className="px-8 py-4 border border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white transition-all duration-300 uppercase tracking-widest text-xs"
                >
                  View All Projects
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
              {/* Large Featured Item */}
               <motion.div
                 className="lg:col-span-8 group cursor-pointer"
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.6 }}
               >
                 <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                    <img
                      src={projects[0]?.images?.[0] || "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"}
                      alt={projects[0]?.title || "Luxury Project"}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/10 transition-colors duration-500"></div>
                    <div className="absolute bottom-0 left-0 p-8 w-full bg-gradient-to-t from-slate-900/90 to-transparent">
                       <span className="text-teal-400 text-xs font-bold uppercase tracking-widest mb-2 block">{projects[0]?.category || "Residential"}</span>
                       <h3 className="text-3xl md:text-4xl font-heading text-white">{projects[0]?.title || "Gulshan Luxury Apartment"}</h3>
                    </div>
                 </div>
               </motion.div>

               {/* Smaller Side Items */}
               <div className="lg:col-span-4 flex flex-col gap-8">
                  {projects.slice(1, 3).map((project, index) => (
                    <motion.div
                      key={project?.title || index}
                      className="group cursor-pointer flex-1"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2 + (index * 0.1) }}
                    >
                      <div className="relative aspect-[4/3] overflow-hidden bg-slate-200">
                         <img
                           src={project?.images?.[0] || `https://images.unsplash.com/photo-${index === 0 ? '1618221195710-dd6b41faaea6' : '1616486338812-3dadae4b4ace'}?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80`}
                           alt={project?.title || "Design Project"}
                           className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                         />
                         <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-500"></div>
                         <div className="absolute bottom-0 left-0 p-6 w-full bg-gradient-to-t from-slate-900/90 to-transparent">
                            <span className="text-teal-400 text-xs font-bold uppercase tracking-widest mb-1 block">{project?.category || "Commercial"}</span>
                            <h3 className="text-xl font-heading text-white">{project?.title || "Project Title"}</h3>
                         </div>
                      </div>
                    </motion.div>
                  ))}
               </div>
            </div>
          </div>
        </section>

        {/* Photo Gallery Section (Category Wise + Lightbox) */}
        <GallerySection />

        {/* Clientele Section - Minimalist */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="container">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-sm font-semibold tracking-widest text-teal-600 uppercase mb-3 block">Trusted By Industry Leaders</span>
            <h2 className="text-3xl md:text-4xl font-heading font-medium text-gray-900">Our Distinguished Clientele</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 items-center opacity-70 hover:opacity-100 transition-opacity duration-500">
            {clients.map((client, index) => (
              <motion.div
                key={client.name}
                className="flex justify-center items-center grayscale hover:grayscale-0 transition-all duration-500"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  className="max-w-full h-12 object-contain"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Gallery Section - Immersive */}
      <section className="py-32 bg-stone-50">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 px-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl"
            >
              <h2 className="text-4xl md:text-5xl font-heading font-medium mb-6 text-gray-900">Visual Experience</h2>
              <p className="text-lg text-gray-600 font-light leading-relaxed">
                Immerse yourself in our world of design through curated video tours and 360-degree virtual walkthroughs.
              </p>
            </motion.div>

            <motion.div
               initial={{ opacity: 0, x: 20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5, delay: 0.2 }}
               className="hidden md:block"
            >
              <Link
                href="/gallery"
                className="group flex items-center text-gray-900 font-medium hover:text-teal-600 transition-colors"
              >
                View Process
                <span className="ml-2 w-8 h-[1px] bg-gray-900 group-hover:bg-teal-600 transition-colors"></span>
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              className="relative group overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src="https://spcdn.shortpixel.ai/spio/ret_img,q_cdnize,to_webp,s_webp/bdinterior.com/wp-content/uploads/2025/09/Niketon-3200-sft-1.jpg"
                  alt="Niketon 3200 sft"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full border border-white/30 bg-white/10 backdrop-blur-md flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
                  <Play className="w-8 h-8 text-white ml-1" />
                </div>
              </div>
              <div className="absolute bottom-8 left-8">
                <span className="text-xs font-bold tracking-widest text-white/80 uppercase mb-2 block">Featured Project</span>
                <h3 className="text-2xl font-heading text-white">Niketon Residnece</h3>
              </div>
            </motion.div>

            <motion.div
              className="relative group overflow-hidden cursor-pointer mt-0 lg:mt-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  >
                    <source src="https://bdinterior.com/wp-content/uploads/2025/09/vr-headset-silhouette-icon-illustration-vector.mp4" type="video/mp4" />
                  </video>
                </div>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full border border-white/30 bg-white/10 backdrop-blur-md flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
                    <span className="text-white text-xs font-bold uppercase tracking-wider">360°</span>
                  </div>
                </div>
                 <div className="absolute bottom-8 left-8">
                  <span className="text-xs font-bold tracking-widest text-white/80 uppercase mb-2 block">Virtual Tour</span>
                  <h3 className="text-2xl font-heading text-white">Experience Space</h3>
                </div>
              </motion.div>
            </div>
          </div>
      </section>

        {/* About Section - Elegant & Textural */}
        <section className="py-32 bg-white relative overflow-hidden">
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 w-1/3 h-full bg-stone-50 -z-10 hidden lg:block"></div>

          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative z-10"
              >
                <div className="w-20 h-[1px] bg-teal-600 mb-6"></div>
                <h2 className="text-3xl md:text-5xl font-heading font-medium text-gray-900 mb-6 leading-tight">
                  We believe that <br />
                  <span className="italic text-teal-600 font-serif">Your Dream Space</span>
                </h2>

                <div className="space-y-6 text-lg text-gray-600 font-light leading-relaxed">
                  <p>
                    At Luxe Design Studio, we believe that luxury lies in the details. Our experienced team of designers collaborates closely with you to capture your vision and craft spaces with care and precision.
                  </p>
                  <p>
                    From reimagining a single room to transforming your entire home, every detail is designed to reflect your style, ensuring a seamless blend of aesthetics and functionality.
                  </p>
                </div>

                <div className="mt-10">
                  <Link
                    href="/about"
                    className="group inline-flex items-center text-gray-900 font-medium tracking-wide hover:text-teal-600 transition-colors"
                  >
                    Read Our Story
                    <span className="ml-4 w-12 h-[1px] bg-gray-300 group-hover:bg-teal-600 transition-colors"></span>
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="relative z-10 aspect-[4/5] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                    alt="Interior Design Showcase"
                    className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                  />
                </div>
                {/* Abstract geometric accents */}
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-stone-100 -z-10"></div>
                <div className="absolute -top-10 -right-10 w-full h-full border border-gray-200 -z-10 hidden md:block"></div>
              </motion.div>
            </div>

            {/* Stats Section - Minimalist */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 border-t border-gray-100 pt-16">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="text-4xl md:text-5xl font-heading font-light text-teal-600 mb-2">{stat.value}</div>
                  <div className="text-sm tracking-widest uppercase text-gray-500">{stat.label}</div>
                  {/* Icon removed for cleaner look, or can be added back very subtly */}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section - Modern Minimalist */}
        <section className="py-32 bg-stone-900 text-white">
          <div className="container">
            <motion.div
              className="mb-20"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
               <span className="text-sm font-semibold tracking-widest text-teal-500 uppercase mb-4 block">Our Expertise</span>
              <h2 className="text-4xl md:text-6xl font-heading font-medium mb-6">Comprehensive Design Solutions</h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-white/10">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  className="group relative border-b border-r border-white/10 p-10 hover:bg-white/5 transition-colors duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="text-4xl mb-8 opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 text-teal-500">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-heading mb-4 text-white group-hover:text-teal-500 transition-colors">{service.title}</h3>
                  <p className="text-white/60 mb-8 font-light leading-relaxed">{service.description}</p>

                  <div className="absolute bottom-10 left-10 opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                     <Link
                      href="/services"
                      className="text-sm tracking-widest uppercase border-b border-teal-500 pb-1 text-teal-500"
                    >
                      Discover
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Projects Section - Gallery Style */}
        <section className="py-32 bg-white">
          <div className="container">
            <div className="flex flex-col md:flex-row justify-between items-end mb-20">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-sm font-semibold tracking-widest text-teal-600 uppercase mb-4 block">Portfolio</span>
                <h2 className="text-4xl md:text-6xl font-heading font-medium text-gray-900">Featured Masterpieces</h2>
              </motion.div>

              <div className="hidden md:block">
                 <Link
                  href="/portfolio"
                  className="px-8 py-4 border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300 uppercase tracking-widest text-xs"
                >
                  View All Projects
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
              {/* Large Featured Item */}
               <motion.div
                 className="lg:col-span-8 group cursor-pointer"
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.6 }}
               >
                  <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                     <div className="absolute inset-0 bg-gray-200 animate-pulse" /> {/* Placeholder */}
                     <img
                       src={projects[0]?.images?.[0] || "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"}
                       alt={projects[0]?.title || "Luxury Project"}
                       className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                     />
                     <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500"></div>
                     <div className="absolute bottom-0 left-0 p-8 w-full bg-gradient-to-t from-black/80 to-transparent">
                        <span className="text-teal-400 text-xs font-bold uppercase tracking-widest mb-2 block">{projects[0]?.category || "Residential"}</span>
                        <h3 className="text-3xl md:text-4xl font-heading text-white">{projects[0]?.title || "Gulshan Luxury Apartment"}</h3>
                     </div>
                  </div>
               </motion.div>

               {/* Smaller Side Items */}
               <div className="lg:col-span-4 flex flex-col gap-8">
                  {projects.slice(1, 3).map((project, index) => (
                    <motion.div
                      key={project?.title || index}
                      className="group cursor-pointer flex-1"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2 + (index * 0.1) }}
                    >
                      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                         <img
                           src={project?.images?.[0] || `https://images.unsplash.com/photo-${index === 0 ? '1618221195710-dd6b41faaea6' : '1616486338812-3dadae4b4ace'}?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80`}
                           alt={project?.title || "Design Project"}
                           className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                         />
                         <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
                         <div className="absolute bottom-0 left-0 p-6 w-full bg-gradient-to-t from-black/80 to-transparent">
                            <span className="text-teal-400 text-xs font-bold uppercase tracking-widest mb-1 block">{project?.category || "Commercial"}</span>
                            <h3 className="text-xl font-heading text-white">{project?.title || "Project Title"}</h3>
                         </div>
                      </div>
                    </motion.div>
                  ))}
               </div>
            </div>

             <div className="mt-12 text-center md:hidden">
                 <Link
                  href="/portfolio"
                  className="px-8 py-4 border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300 uppercase tracking-widest text-xs inline-block"
                >
                  View All Projects
                </Link>
              </div>
          </div>
        </section>

        {/* Testimonials Section - Premium Trust */}
        <section className="py-32 bg-stone-50">
          <div className="container">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl md:text-5xl font-heading font-medium mb-4 text-gray-900">Voices of Satisfaction</h2>
              <div className="w-24 h-[1px] bg-teal-600 mx-auto my-6"></div>
              <h2 className="text-3xl md:text-5xl font-heading text-slate-900 mb-16">What Our Clients Say</h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  className="bg-white p-10 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] border-t-2 border-transparent hover:border-teal-600 transition-all duration-300"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="flex mb-6 text-teal-500 gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  <p className="text-slate-600 mb-8 leading-relaxed italic">"{testimonial.content}"</p>

                  <div className="flex items-center gap-4">
                     <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center text-xl font-heading text-teal-600">
                        {testimonial.name.charAt(0)}
                     </div>
                     <div>
                        <div className="font-heading font-medium text-gray-900">{testimonial.name}</div>
                        <div className="text-sm text-gray-500 uppercase tracking-wider text-xs">{testimonial.role}, {testimonial.company}</div>
                     </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section - Professional */}
        <section className="py-32 bg-white">
          <div className="container">
             <div className="flex flex-col md:flex-row justify-between items-end mb-20">
               <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                 <span className="text-sm font-semibold tracking-widest text-teal-600 uppercase mb-4 block">Our Designers</span>
                 <h2 className="text-3xl md:text-5xl font-heading text-slate-900">Meet The Experts</h2>
              </motion.div>

              <Link
                href="/team"
                   className="flex items-center text-gray-900 font-medium hover:text-teal-600 transition-colors"
                >
                  View All Team
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Link>
              </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {[
                {
                  name: 'Alexandra Morgan',
                  role: 'Founder & Creative Director',
                  experience: '15+ years',
                  image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                },
                {
                  name: 'James Richardson',
                  role: 'Lead Designer',
                  experience: '10+ years',
                   image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                },
                {
                  name: 'Sophia Chen',
                  role: 'Commercial Design Director',
                  experience: '12+ years',
                   image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                }
              ].map((member, index) => (
                <motion.div
                  key={member.name}
                  className="group relative overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                   <div className="aspect-[3/4] overflow-hidden bg-gray-100 grayscale group-hover:grayscale-0 transition-all duration-700">
                     <img
                       src={member.image}
                       alt={member.name}
                       className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                     />
                   </div>

                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>

                   <div className="absolute bottom-0 left-0 p-8 w-full">
                      <h3 className="text-2xl font-heading text-white mb-1">{member.name}</h3>
                      <p className="text-teal-400 font-medium text-sm tracking-widest uppercase mb-2">{member.role}</p>
                      <p className="text-white/60 text-xs">{member.experience} experience</p>
                   </div>
                </motion.div>
              ))}
            </div>

             <div className="mt-12 text-center md:hidden">
                 <Link
                  href="/about"
                  className="px-8 py-4 border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300 uppercase tracking-widest text-xs inline-block"
                >
                  Meet Full Team
                </Link>
              </div>
          </div>
        </section>

        {/* Estimate Calculator Section - Premium Tool */}
        <section className="py-32 bg-stone-50 border-t border-gray-200">
          <div className="container">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
               <span className="text-sm font-semibold tracking-widest text-teal-600 uppercase mb-4 block">Cost Estimator</span>
              <h2 className="text-4xl md:text-5xl font-heading font-medium mb-6 text-gray-900">Get Your Personalized Estimate</h2>
              <p className="text-gray-600 max-w-2xl mx-auto font-light leading-relaxed">
                Discover the approximate cost of your dream interior functionality in just a few clicks. Transparent pricing, no hidden fees.
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] overflow-hidden border border-gray-100 relative">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-400 to-teal-600"></div>
              {isCalculating ? (
                <div className="p-12 text-center h-[500px] flex flex-col justify-center items-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-teal-50 mx-auto mb-6">
                    <svg className="animate-spin h-10 w-10 text-teal-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  </div>
                  <h3 className="text-2xl font-heading text-gray-900 mb-2">Calculating Your Vision</h3>
                  <p className="text-gray-500">Please wait while we prepare your personalized estimate...</p>
                </div>
              ) : (
                <div className="p-6 md:p-10 bg-white">
                  <div className="nqg-wrapper">
                    {renderProgressBar()}

                    <form id="nqg-calculator-form">
                      {renderStepContent()}
                    </form>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* CTA Section - Final Engagement */}
        <section className="py-32 bg-stone-900 border-t border-stone-800 relative overflow-hidden">
          {/* Background Gradient */}
           <div className="absolute inset-0 bg-gradient-to-br from-stone-900 via-stone-900 to-teal-900/20"></div>

           <div className="container relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-6xl font-heading font-medium mb-8 text-white">Ready to Transform Your Space?</h2>
              <p className="text-stone-300 max-w-2xl mx-auto mb-12 text-lg font-light leading-relaxed">
                Schedule a consultation with our design experts today and take the first step towards your dream interior.
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <button
                  onClick={() => setIsBookingOpen(true)}
                  className="inline-flex items-center justify-center px-10 py-4 bg-teal-600 text-white font-medium hover:bg-teal-700 transition-all hover:scale-105 shadow-lg shadow-teal-900/20"
                >
                  <Calendar className="mr-2 h-5 w-5" />
                  Schedule Consultation
                </button>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center justify-center px-10 py-4 border border-white/20 text-white font-medium hover:bg-white/10 transition-colors backdrop-blur-sm"
                >
                  View Our Masterpieces
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
      </MainLayout>
    )
  }