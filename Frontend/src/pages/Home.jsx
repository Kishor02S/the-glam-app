import React from 'react'
import { Container, Row, Col, Carousel } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { FaCrown, FaSpa, FaHeart } from 'react-icons/fa'
import './Home.css'
import bgimg from './7052824.jpg' // Keeping original image import for now

const Home = () => {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="mb-5 mb-lg-0">
              <div className="hero-content">
                <h1 className="hero-title">
                  Reveal Your Inner <span className="hero-highlight">Glow</span>
                </h1>
                <p className="hero-tagline">
                  Experience premium beauty services tailored just for you.
                  From revitalizing facials to stylish makeovers, we are your destination for elegance.
                </p>
                <div className="d-flex gap-3">
                  <Link to="/booking" className="btn btn-primary-pink">Book Appointment</Link>
                  <Link to="/services" className="btn btn-outline-pink">View Services</Link>
                </div>
              </div>
            </Col>
            <Col lg={6}>
              <div className="hero-image-wrapper">
                <div className="hero-decorative-circle"></div>
                <img src={bgimg} alt="Beauty Salon Model" className="hero-img" />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* FEATURES SECTION */}
      <section className="features-section">
        <Container>
          <div className="text-center mb-5">
            <h2 className="section-title">Why Choose The Glam?</h2>
            <p className="text-muted">Dedicated to perfection, driven by passion</p>
          </div>

          <Row>
            <Col md={4} className="mb-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <FaCrown />
                </div>
                <h3 className="feature-title">Expert Stylists</h3>
                <p className="feature-text">
                  Our team of certified professionals brings years of experience and artistic flair to every service.
                </p>
              </div>
            </Col>
            <Col md={4} className="mb-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <FaSpa />
                </div>
                <h3 className="feature-title">Premium Products</h3>
                <p className="feature-text">
                  We use only the finest, dermatologically tested products to ensure safety and stunning results.
                </p>
              </div>
            </Col>
            <Col md={4} className="mb-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <FaHeart />
                </div>
                <h3 className="feature-title">Relaxing Ambiance</h3>
                <p className="feature-text">
                  Step into a sanctuary of calm and luxury designed to help you unwind and rejuvenate.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA PARALLAX */}
      <section className="cta-section">
        <Container>
          <h2 className="cta-title">Ready for a Makeover?</h2>
          <p className="cta-text">Book your session today and let us pamper you with the best care.</p>
          <Link to="/booking" className="btn btn-primary-pink btn-lg">Book Now</Link>
        </Container>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials-section">
        <Container>
          <h2 className="section-title text-center text-pink mb-5">Client Love</h2>

          <Carousel indicators={false} controls={true} interval={5000} variant="dark">
            <Carousel.Item>
              <div className="testimonial-card">
                <p className="testimonial-text">
                  "Absolutely amazing experience! The facial left my skin glowing for days. The staff is so polite and professional."
                </p>
                <div className="testimonial-author">- Sara, Regular Client</div>
              </div>
            </Carousel.Item>

            <Carousel.Item>
              <div className="testimonial-card">
                <p className="testimonial-text">
                  "The best salon in Hubballi! I got my hair colored here and the results were stunning. Highly recommend their services."
                </p>
                <div className="testimonial-author">- Laya, Student</div>
              </div>
            </Carousel.Item>

            <Carousel.Item>
              <div className="testimonial-card">
                <p className="testimonial-text">
                  "Professional, clean, and very welcoming. I always feel relaxed after my appointments here."
                </p>
                <div className="testimonial-author">- Dhanya, Professional</div>
              </div>
            </Carousel.Item>
          </Carousel>
        </Container>
      </section>
    </>
  )
}

export default Home
