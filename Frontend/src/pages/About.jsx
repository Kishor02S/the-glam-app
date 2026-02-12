import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { FaBullseye, FaEye } from 'react-icons/fa'
import './About.css'
import Aboutus from './Aboutus.jpg'
import Aboutimg from './Aboutimg.jpg'

const About = () => {
  return (
    <>
      {/* HEADER SECTION */}
      <section className="about-section">
        <Container>
          <div className="text-center mb-5">
            <h2 className="section-title">Who We Are</h2>
            <p className="text-muted">A legacy of beauty, care, and excellence</p>
          </div>

          <Row className="align-items-center mb-5">
            <Col md={6}>
              <div className="about-image-wrapper mb-4 mb-md-0">
                <img src={Aboutus} alt="The Glam Team" className="about-img" />
              </div>
            </Col>
            <Col md={6}>
              <h3 className="section-title text-start mb-3" style={{ fontSize: '2rem' }}>Our Journey</h3>
              <p className="about-text">
                The Glam App began as a dream in 2015 by <span className="about-highlight">Ms. Devaki Shetty</span>.
                Starting as a humble home-based setup, her passion for beauty and commitment to quality quickly earned the trust of her clients.
              </p>
              <p className="about-text">
                Over the years, we have grown into a fully established beauty parlour in Hubballi, offering a wide range of services
                from traditional treatments to modern makeovers. We believe in enhancing your natural beauty while ensuring a
                relaxing and hygienic experience.
              </p>
            </Col>
          </Row>

          {/* MISSION & VISION */}
          <Row className="mt-5">
            <Col md={6} className="mb-4">
              <div className="mv-card">
                <div className="mv-icon"><FaBullseye /></div>
                <h3 className="mv-title">Our Mission</h3>
                <p className="about-text">
                  To provide top-tier beauty services that empower confidence. We are dedicated to using high-quality products,
                  maintaining strict hygiene, and delivering personalized care to every client who walks through our doors.
                </p>
              </div>
            </Col>
            <Col md={6} className="mb-4">
              <div className="mv-card">
                <div className="mv-icon"><FaEye /></div>
                <h3 className="mv-title">Our Vision</h3>
                <p className="about-text">
                  To be the most trusted beauty destination in the region, known for innovation and excellence.
                  We strive to blend traditional artistry with modern techniques to create a holistic beauty experience.
                </p>
              </div>
            </Col>
          </Row>

          {/* EXTRA IMAGE SECTION */}
          <Row className="mt-5 justify-content-center">
            <Col md={10}>
              <div className="about-image-wrapper">
                <img src={Aboutimg} alt="Salon Interior" className="about-img" style={{ maxHeight: '400px', objectFit: 'cover' }} />
              </div>
            </Col>
          </Row>

        </Container>
      </section>
    </>
  )
}

export default About
