'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { alumniData } from './data'
import './alumni.css'

export default function AlumniPage() {
  const router = useRouter()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [galleryIndex, setGalleryIndex] = useState(0)
  const [alumniIndex, setAlumniIndex] = useState(0)

  const heroSlides = [
    {
      title: "Bridging Alumni",
      subtitle: "Building Futures",
      university: "Dr. APJ Abdul Kalam Women's Institute of Technology",
      description: "Exclusive Learning Opportunities for Alumni - Enroll Now!",
      buttonText: "READ MORE →"
    },
    {
      title: "",
      subtitle: "",
      university: "",
      description: "Exclusive Learning Opportunities for Alumni – Enroll Now!",
      buttonText: "READ MORE →",
      isCircularLayout: true
    },
    {
      title: "Your Journey",
      subtitle: "Our Pride",
      university: "Dr. APJ Abdul Kalam Women's Institute of Technology",
      description: "Celebrating achievements and building a stronger community",
      buttonText: "EXPLORE →"
    }
  ]

  const campusGalleryData = [
    {
      id: 1,
      title: 'Innovation Lab',
      description: 'Hands-on prototypes and industry-led research pods.',
      image: '/images/gallery1.jpg'
    },
    {
      id: 2,
      title: 'Campus Drive of Accenture',
      description: 'On-campus recruitment drive providing opportunities for students to showcase their skills and secure placements.',
      image: '/images/gallery2.jpg'
    },
    {
      id: 3,
      title: 'Farewell Party of 2020-24 Batch',
      description: 'A memorable farewell celebration honoring the graduating batch with emotions, gratitude, and best wishes.',
      image: '/images/gallery3.jpg'
    },
    {
      id: 4,
      title: 'Holi Milan Samaroh 2025',
      description: 'Celebrating the festival of colors with joy, music, and traditional festivities bringing together the entire campus community.',
      image: '/images/gallery4.jpg'
    },
    {
      id: 5,
      title: 'Cleanliness is Service Program Winner in Rangoli, Speech, Quiz',
      description: 'Celebrating winners of the Cleanliness is Service program in Rangoli, Speech, and Quiz competitions.',
      image: '/images/gallery5.jpg'
    },
    {
      id: 6,
      title: 'Cultural Avenue',
      description: 'Art showcases and alumni exhibitions year-round.',
      image: '/images/gallery6.jpg'
    },
    {
      id: 7,
      title: '3rd Printing at DCE',
      description: 'The third printing ceremony marking another milestone in academic excellence and knowledge dissemination.',
      image: '/images/gallery7.jpg'
    },
    {
      id: 8,
      title: 'Plantation',
      description: 'A green initiative promoting environmental awareness through tree plantation for a sustainable campus.',
      image: '/images/gallery8.jpg'
    }
  ]

  const globalCityData = [
    { name: 'Bangalore', count: 72 },
    { name: 'Kolkata', count: 68 },
    { name: 'Gurgaon', count: 64 },
    { name: 'Pune', count: 58 }
  ]

  const totalGallerySlides = Math.max(1, campusGalleryData.length - 2) // Show 3 at a time, so positions = total - 2
  // For notable alumni: show 3 at once, but navigate one at a time
  // Total positions = total alumni - 2 (since we show 3 at once)
  const totalAlumniSlides = Math.max(1, alumniData.length - 2)

  // Hero carousel auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  // Gallery auto-slide - disabled for manual navigation
  // useEffect(() => {
  //   if (totalGallerySlides <= 1) return
  //   const interval = setInterval(() => {
  //     setGalleryIndex((prev) => (prev + 1) % totalGallerySlides)
  //   }, 4000)
  //   return () => clearInterval(interval)
  // }, [totalGallerySlides])

  // Alumni carousel auto-slide - disabled for manual navigation
  // useEffect(() => {
  //   if (totalAlumniSlides <= 1) return
  //   const interval = setInterval(() => {
  //     setAlumniIndex((prev) => (prev + 1) % totalAlumniSlides)
  //   }, 5000)
  //   return () => clearInterval(interval)
  // }, [totalAlumniSlides])

  const handleExploreMap = () => {
    // Open Google Maps with a search for Dr. APJ Abdul Kalam Women's Institute of Technology
    window.open('https://www.google.com/maps/search/Dr+APJ+Abdul+Kalam+Women\'s+Institute+of+Technology', '_blank')
  }

  const handleFeedbackClick = () => {
    router.push('/')
  }

  return (
    <div className="alumni-container">
      {/* Hero Section with 3 Slides */}
      <section className="hero-section">
        <div className="hero-carousel">
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
            >
              <div className={`hero-content ${slide.isCircularLayout ? 'circular-layout' : ''}`}>
                {slide.isCircularLayout ? (
                  <>
                    <div className="hero-circular-images">
                      {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className={`hero-image-circle circle-${i}`}>
                          <div className="circle-inner-border"></div>
                          <div className="circle-outer-ring"></div>
                          <div className="circle-content">
                            <img 
                              src={`/images/hero${i}.jpg`} 
                              alt={`Hero ${i}`}
                              className="circle-image"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="hero-overlay-content">
                      <p className="hero-description-overlay">{slide.description}</p>
                      <button className="hero-button-overlay">{slide.buttonText}</button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="hero-text">
                      <h1 className="hero-title-main">{slide.title}</h1>
                      <h2 className="hero-title-sub">{slide.subtitle}</h2>
                      <div className="hero-university-banner">
                        <span>{slide.university}</span>
                      </div>
                      <p className="hero-description">{slide.description}</p>
                      <button className="hero-button">{slide.buttonText}</button>
                    </div>
                    <div className="hero-images">
                      {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="hero-image-diamond">
                          <div className="diamond-placeholder">
                            <img 
                              src={`/images/hero${i}.jpg`} 
                              alt={`Hero ${i}`}
                              className="diamond-image"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="hero-dots">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </section>

      {/* Welcome Section */}
      <section className="welcome-section">
        <div className="welcome-content">
          <div className="welcome-text">
            <h2 className="welcome-title">Welcome to Our Alumni Community</h2>
            <p className="welcome-tagline">Connecting Past, Present, and Future</p>
            <p className="welcome-description">
              We are thrilled to have you as part of our growing alumni network. 
              Our community represents excellence, innovation, and lifelong learning. 
              Together, we continue to build bridges between our past achievements and future aspirations, 
              creating opportunities for growth, mentorship, and collaboration.
            </p>
            <p className="welcome-description">
              Whether you're looking to reconnect with classmates, share your achievements, 
              mentor current students, or explore new opportunities, our alumni platform 
              is here to support your journey.
            </p>
          </div>
          <div className="welcome-image">
            <img 
              src="/images/welcome.jpg" 
              alt="Dr. APJ Abdul Kalam Women's Institute of Technology Campus"
              className="welcome-campus-image"
            />
          </div>
        </div>
      </section>

      {/* 4-Part Grid Section */}
      <section className="grid-section">
        <div className="grid-container">
          <div className="grid-item register-item">
            <div className="register-background">
              <div className="register-overlay">
                <div className="register-content">
                  <h3 className="register-title">Join Our Community</h3>
                  <button className="register-button">Register Now</button>
                  <p className="register-subtitle">Network for Growth</p>
                  <div className="register-flourish"></div>
                </div>
              </div>
              <div className="register-border-left"></div>
              <div className="register-border-right"></div>
              <div className="register-border-bottom"></div>
            </div>
          </div>
          <div className="grid-item newsroom-item">
            <h3>Newsroom</h3>
            <div className="news-items">
              <div className="news-item">
                <p>Alumni Meet 2024 - A Grand Success</p>
                <span className="news-date">Dec 2024</span>
              </div>
              <div className="news-item">
                <p>New Mentorship Program Launched</p>
                <span className="news-date">Nov 2024</span>
              </div>
              <div className="news-item">
                <p>Alumni Achievement Awards Announced</p>
                <span className="news-date">Oct 2024</span>
              </div>
              <div className="news-item">
                <p>Annual Networking Conference Scheduled</p>
                <span className="news-date">Sep 2024</span>
              </div>
            </div>
            <button className="grid-button">View All →</button>
          </div>
          <div className="grid-item events-item">
            <h3>Upcoming Events</h3>
            <div className="event-items">
              <div className="event-item">
                <span className="event-date">
                  <span className="event-month">Jan</span>
                  <span className="event-day">15</span>
                </span>
                <p>Alumni Networking Dinner</p>
              </div>
              <div className="event-item">
                <span className="event-date">
                  <span className="event-month">Feb</span>
                  <span className="event-day">20</span>
                </span>
                <p>Career Development Workshop</p>
              </div>
              <div className="event-item">
                <span className="event-date">
                  <span className="event-month">Mar</span>
                  <span className="event-day">10</span>
                </span>
                <p>Annual Alumni Reunion</p>
              </div>
              <div className="event-item">
                <span className="event-date">
                  <span className="event-month">Apr</span>
                  <span className="event-day">5</span>
                </span>
                <p>Industry Leaders Summit</p>
              </div>
            </div>
            <button className="grid-button">View Calendar →</button>
          </div>
          <div className="grid-item giveback-item">
            <div className="giveback-content">
              <div className="giveback-image-section">
                <div className="giveback-image-wrapper">
                  <img 
                    src="/images/giveback2.png" 
                    alt="Giving and receiving gifts" 
                    className="giveback-image"
                  />
                </div>
              </div>
              <div className="giveback-text-section">
                <h3 className="giveback-title">Let's</h3>
                <h3 className="giveback-title">Give</h3>
                <h3 className="giveback-title">Back</h3>
                <button className="giveback-button">Know More</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Square Action Cards */}
      <section className="action-cards-section">
        <div className="action-cards-container">
          <div className="action-card">
            <div className="action-icon">🏆</div>
            <h3>Share Achievements</h3>
            <p>Celebrate your milestones and inspire others</p>
            <button className="action-button">Share Now</button>
          </div>
          <div className="action-card">
            <div className="action-icon">👥</div>
            <h3>Be a Mentor</h3>
            <p>Guide the next generation of students</p>
            <button className="action-button">Become Mentor</button>
          </div>
          <div className="action-card">
            <div className="action-icon">💼</div>
            <h3>Share Opportunities</h3>
            <p>Post job openings and internships</p>
            <button className="action-button">Post Job</button>
          </div>
          <div className="action-card">
            <div className="action-icon">📧</div>
            <h3>Invite a Friend</h3>
            <p>Help expand our alumni network</p>
            <button className="action-button">Invite Now</button>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery-section">
        <h2 className="section-title">Campus Gallery</h2>
        <div className="gallery-carousel-container">
          <div 
            className="gallery-carousel-track"
            style={{ 
              transform: `translateX(calc(-${galleryIndex} * ((100% - 60px) / 3 + 30px)))`
            }}
          >
            {campusGalleryData.map((spot) => (
              <div key={spot.id} className="gallery-carousel-card">
                <div className="gallery-carousel-image">
                  <img
                    src={spot.image}
                    alt={spot.title}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = 'https://via.placeholder.com/400x250/667eea/ffffff?text=Campus'
                    }}
                  />
                </div>
                <div className="gallery-carousel-info">
                  <h3>{spot.title}</h3>
                  <p>{spot.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="gallery-carousel-nav">
          <button 
            className="gallery-nav-btn prev"
            onClick={() => setGalleryIndex((prev) => Math.max(0, prev - 1))}
            disabled={galleryIndex === 0}
          >
            ←
          </button>
          <div className="gallery-dots">
            {Array.from({ length: totalGallerySlides }).map((_, i) => (
              <button
                key={i}
                className={`gallery-dot ${i === galleryIndex ? 'active' : ''}`}
                onClick={() => setGalleryIndex(i)}
              />
            ))}
          </div>
          <button 
            className="gallery-nav-btn next"
            onClick={() => setGalleryIndex((prev) => Math.min(totalGallerySlides - 1, prev + 1))}
            disabled={galleryIndex >= totalGallerySlides - 1}
          >
            →
          </button>
        </div>
      </section>

      {/* Notable Alumni Section */}
      <section className="notable-alumni-section">
        <h2 className="section-title">Notable Alumni</h2>
        <div className="alumni-carousel-container">
          <div 
            className="alumni-carousel-track"
            style={{ 
              transform: `translateX(calc(-${alumniIndex} * ((100% - 40px) / 3 * 0.75 + 20px)))`
            }}
          >
            {alumniData.map((alumni) => (
              <div key={alumni.id} className="alumni-carousel-card">
                <div className="alumni-carousel-image">
                  <img
                    src={alumni.image}
                    alt={alumni.name}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(alumni.name)}&size=400&background=667eea&color=fff&bold=true&format=png`
                    }}
                  />
                </div>
                <div className="alumni-carousel-info">
                  <h3>{alumni.name}</h3>
                  <p className="alumni-company">{alumni.companyName}</p>
                  <p className="alumni-designation">{alumni.designation}</p>
                  <p className="alumni-session">{alumni.session}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="alumni-carousel-nav">
          <button 
            className="alumni-nav-btn prev"
            onClick={() => setAlumniIndex((prev) => Math.max(0, prev - 1))}
            disabled={alumniIndex === 0}
          >
            ←
          </button>
          <div className="alumni-dots">
            {Array.from({ length: totalAlumniSlides }).map((_, i) => (
              <button
                key={i}
                className={`alumni-dot ${i === alumniIndex ? 'active' : ''}`}
                onClick={() => setAlumniIndex(i)}
              />
            ))}
          </div>
          <button 
            className="alumni-nav-btn next"
            onClick={() => setAlumniIndex((prev) => Math.min(totalAlumniSlides - 1, prev + 1))}
            disabled={alumniIndex >= totalAlumniSlides - 1}
          >
            →
          </button>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="map-overlay">
          <h2 className="section-title">Around The World</h2>
          <div className="map-locations">
            {globalCityData.map((city, index) => (
              <div key={city.name} className="city-card">
                <div className="city-icon">🏙️</div>
                <div className="city-name">{city.name}</div>
                <div className="city-count">
                  <span className="city-number">{`${city.count}+`}</span> alumni
                </div>
              </div>
            ))}
          </div>
          <button className="explore-map-button" onClick={handleExploreMap}>
            Explore on map
          </button>
        </div>
      </section>

      <button
        className="feedback-float-button"
        onClick={handleFeedbackClick}
        aria-label="Open feedback form"
      >
        Feedback
      </button>
    </div>
  )
}
