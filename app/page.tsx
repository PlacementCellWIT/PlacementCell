'use client'

import { useState, FormEvent } from 'react'
import './feedback.css'

export default function FeedbackPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    studentId: '',
    phone: '',
    course: '',
    year: '',
    companyName: '',
    placementStatus: '',
    rating: '',
    trainingRating: '',
    placementRating: '',
    supportRating: '',
    feedback: '',
    suggestions: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus('success')
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          studentId: '',
          phone: '',
          course: '',
          year: '',
          companyName: '',
          placementStatus: '',
          rating: '',
          trainingRating: '',
          placementRating: '',
          supportRating: '',
          feedback: '',
          suggestions: ''
        })
        setSubmitStatus('idle')
      }, 3000)
    }, 1500)
  }

  return (
    <div className="feedback-container">
      <div className="feedback-card">
        <div className="feedback-header">
          <h1>Training & Placement Cell</h1>
          <h2>Feedback Form</h2>
          <p>Your feedback helps us improve our services</p>
        </div>

        {submitStatus === 'success' && (
          <div className="success-message">
            <span className="success-icon">✓</span>
            <p>Thank you! Your feedback has been submitted successfully.</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="feedback-form">
          {/* Personal Information */}
          <section className="form-section">
            <h3>Personal Information</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name <span className="required">*</span></label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="studentId">Student ID <span className="required">*</span></label>
                <input
                  type="text"
                  id="studentId"
                  name="studentId"
                  value={formData.studentId}
                  onChange={handleChange}
                  required
                  placeholder="Enter your student ID"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email <span className="required">*</span></label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email"
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="course">Course <span className="required">*</span></label>
                <select
                  id="course"
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select your course</option>
                  <option value="btech">B.Tech</option>
                  <option value="mtech">M.Tech</option>
                  <option value="mba">MBA</option>
                  <option value="msc">M.Sc</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="year">Year <span className="required">*</span></label>
                <select
                  id="year"
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select year</option>
                  <option value="1">1st Year</option>
                  <option value="2">2nd Year</option>
                  <option value="3">3rd Year</option>
                  <option value="4">4th Year</option>
                  <option value="alumni">Alumni</option>
                </select>
              </div>
            </div>
          </section>

          {/* Placement Information */}
          <section className="form-section">
            <h3>Placement Information</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="companyName">Company Name (if placed)</label>
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="Enter company name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="placementStatus">Placement Status <span className="required">*</span></label>
                <select
                  id="placementStatus"
                  name="placementStatus"
                  value={formData.placementStatus}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select status</option>
                  <option value="placed">Placed</option>
                  <option value="not-placed">Not Placed</option>
                  <option value="higher-studies">Higher Studies</option>
                  <option value="entrepreneurship">Entrepreneurship</option>
                </select>
              </div>
            </div>
          </section>

          {/* Ratings */}
          <section className="form-section">
            <h3>Ratings</h3>
            <div className="form-group">
              <label>Overall Training & Placement Services <span className="required">*</span></label>
              <div className="rating-group">
                {[1, 2, 3, 4, 5].map((value) => (
                  <label key={value} className="rating-label">
                    <input
                      type="radio"
                      name="rating"
                      value={value}
                      checked={formData.rating === value.toString()}
                      onChange={handleChange}
                      required
                    />
                    <span className="star">★</span>
                    <span className="rating-value">{value}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Training Programs Rating</label>
                <select
                  name="trainingRating"
                  value={formData.trainingRating}
                  onChange={handleChange}
                >
                  <option value="">Select rating</option>
                  <option value="5">Excellent (5)</option>
                  <option value="4">Very Good (4)</option>
                  <option value="3">Good (3)</option>
                  <option value="2">Fair (2)</option>
                  <option value="1">Poor (1)</option>
                </select>
              </div>
              <div className="form-group">
                <label>Placement Support Rating</label>
                <select
                  name="placementRating"
                  value={formData.placementRating}
                  onChange={handleChange}
                >
                  <option value="">Select rating</option>
                  <option value="5">Excellent (5)</option>
                  <option value="4">Very Good (4)</option>
                  <option value="3">Good (3)</option>
                  <option value="2">Fair (2)</option>
                  <option value="1">Poor (1)</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Overall Support & Guidance Rating</label>
              <select
                name="supportRating"
                value={formData.supportRating}
                onChange={handleChange}
              >
                <option value="">Select rating</option>
                <option value="5">Excellent (5)</option>
                <option value="4">Very Good (4)</option>
                <option value="3">Good (3)</option>
                <option value="2">Fair (2)</option>
                <option value="1">Poor (1)</option>
              </select>
            </div>
          </section>

          {/* Feedback */}
          <section className="form-section">
            <h3>Feedback & Suggestions</h3>
            <div className="form-group">
              <label htmlFor="feedback">Your Feedback <span className="required">*</span></label>
              <textarea
                id="feedback"
                name="feedback"
                value={formData.feedback}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Please share your experience with the Training & Placement Cell..."
              />
            </div>
            <div className="form-group">
              <label htmlFor="suggestions">Suggestions for Improvement</label>
              <textarea
                id="suggestions"
                name="suggestions"
                value={formData.suggestions}
                onChange={handleChange}
                rows={5}
                placeholder="Any suggestions to help us improve our services..."
              />
            </div>
          </section>

          <div className="form-actions">
            <button
              type="submit"
              className="submit-button"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

