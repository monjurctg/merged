import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import Script from 'next/script'
import { useState, useEffect } from 'react'
import { X, Calculator } from 'lucide-react'
import { FloatingWidget } from '@/components/floating-widget'

export function MainLayout({ children }: { children: React.ReactNode }) {
  const [isWidgetOpen, setIsWidgetOpen] = useState(false)
  const [isWidgetVisible, setIsWidgetVisible] = useState(true)
  const [currentStep, setCurrentStep] = useState(1)

  const [formData, setFormData] = useState({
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

  const [result, setResult] = useState<number | null>(null)
  const [isCalculating, setIsCalculating] = useState(false)

  // Handle escape key to close widget
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsWidgetOpen(false)
        setCurrentStep(1)
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [])

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target

    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked
      setFormData(prev => ({
        ...prev,
        [name]: checked
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }))
    }
  }

  // Handle room counter changes
  const handleRoomCountChange = (room: string, delta: number) => {
    setFormData(prev => ({
      ...prev,
      rooms: {
        ...prev.rooms,
        [room]: Math.max(0, (prev.rooms[room] || 0) + delta)
      }
    }))
  }

  // Handle room feature selection
  const handleFeatureChange = (roomKey: string, featureValue: string, checked: boolean) => {
    setFormData(prev => {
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

  // Calculate estimate using Laravel backend API
  const calculateEstimate = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsCalculating(true)

    try {
      // Prepare rooms data for API
      const selectedRooms = Object.entries(formData.rooms)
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
          size: parseFloat(formData.size) || 0,
          rooms: selectedRooms,
          package: packageMap[formData.package] || 'standard'
        })
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setResult(data.data.estimate)
        setCurrentStep(6) // Go to finish step
      }
    } catch (err) {
      console.error('Estimate calculation error:', err)
    } finally {
      setIsCalculating(false)
    }
  }

  // Reset form
  const resetForm = () => {
    setResult(null)
    setCurrentStep(1)
    setFormData({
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
                value={formData.size}
                onChange={handleInputChange}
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
                    checked={formData.readyFlat === 'Yes'}
                    onChange={handleInputChange}
                    required
                  />
                  <span>✅ Ready for Interior</span>
                </label>
                <label>
                  <input
                    type="radio"
                    name="readyFlat"
                    value="No"
                    checked={formData.readyFlat === 'No'}
                    onChange={handleInputChange}
                  />
                  <span>❌ Not Ready</span>
                </label>
                <label>
                  <input
                    type="radio"
                    name="readyFlat"
                    value="Under Construction"
                    checked={formData.readyFlat === 'Under Construction'}
                    onChange={handleInputChange}
                  />
                  <span>🏗️ Under Construction</span>
                </label>
              </div>
            </div>

            <div className="nqg-room-selectors">
              <h4 className="select-rooms-title">Select Rooms</h4>
              {Object.entries(formData.rooms).map(([roomName, count]) => (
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
                disabled={!formData.size || !formData.readyFlat}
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
              {Object.entries(formData.rooms)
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
                              checked={(formData.roomFeatures[roomKey] || []).includes(feature.value)}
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
                  checked={formData.package === 'package_1756276043647'}
                  onChange={handleInputChange}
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
                  checked={formData.package === 'package_1756276069222'}
                  onChange={handleInputChange}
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
                  checked={formData.package === 'package_1756276096854'}
                  onChange={handleInputChange}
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
                value={formData.fullName}
                onChange={handleInputChange}
                required
              />
              <input
                type="email"
                name="email"
                className="nqg_email_address"
                placeholder="Email ID"
                value={formData.email}
                onChange={handleInputChange}
                required
              />

              <div className="nqg-phone-field-wrapper">
                <select
                  name="countryCode"
                  className="nqg-country-code-select nqg-select"
                  value={formData.countryCode}
                  onChange={handleInputChange}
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
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <p className="nqg-phone-notice">We may contact you to follow up.</p>

              <input
                type="text"
                name="location"
                placeholder="Location"
                value={formData.location}
                onChange={handleInputChange}
                required
              />

              <label className="sms-checkbox">
                <input
                  type="checkbox"
                  name="smsUpdates"
                  value="1"
                  checked={formData.smsUpdates}
                  onChange={handleInputChange}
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
                onClick={resetForm}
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
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow">
        {children}
      </main>

      <Footer />
      <FloatingWidget />

      {/* Floating Cost Calculator Widget */}
      <div className="fixed bottom-6 right-6 z-50">
        {/* Widget Button */}
        {isWidgetVisible && !isWidgetOpen && (
          <button
            onClick={() => setIsWidgetOpen(true)}
            className="bg-teal-600 text-white rounded-full p-4 shadow-lg hover:bg-teal-700 transition-all duration-300 flex items-center gap-2"
            aria-label="Calculate Cost"
          >
            <Calculator className="h-6 w-6" />
            <span className="hidden sm:inline">Calculate Cost</span>
          </button>
        )}

        {/* Widget Popup */}
        {isWidgetOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-2 sm:p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-4 sm:p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900">Interior Cost Calculator</h3>
                  <button
                    onClick={() => {
                      setIsWidgetOpen(false)
                      resetForm()
                    }}
                    className="text-gray-500 hover:text-gray-700"
                    aria-label="Close"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                {isCalculating ? (
                  <div className="text-center py-4">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-teal-100">
                      <svg className="animate-spin h-8 w-8 text-teal-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    </div>
                    <p className="mt-4 text-gray-600">Calculating your estimate...</p>
                  </div>
                ) : (
                  <div className="nqg-wrapper">
                    {renderProgressBar()}

                    <form id="nqg-calculator-form">
                      {renderStepContent()}
                    </form>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Hide widget button when popup is open */}
      {isWidgetOpen && (
        <button
          onClick={() => {
            setIsWidgetOpen(false)
            setIsWidgetVisible(false)
            resetForm()
            // Show again after 5 seconds
            setTimeout(() => setIsWidgetVisible(true), 5000)
          }}
          className="fixed bottom-6 right-6 bg-gray-800 text-white rounded-full p-2 shadow-lg hover:bg-gray-900 transition-all duration-300 z-40"
          aria-label="Hide Widget"
        >
          <X className="h-4 w-4" />
        </button>
      )}

      {/* Calendly Script */}
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="afterInteractive"
        onLoad={() => {
          console.log('Calendly script loaded');
          // Set a small delay to ensure Calendly is fully initialized
          setTimeout(() => {
            if (typeof window !== 'undefined') {
              // @ts-ignore
              window.calendlyScriptLoaded = true;
            }
          }, 500);
        }}
        onError={(e) => {
          console.error('Calendly script failed to load:', e);
        }}
      />
    </div>
  )
}