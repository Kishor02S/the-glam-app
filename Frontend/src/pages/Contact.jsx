import React from 'react'
import { Container, Row, Col, Form, Button } from 'react-bootstrap'
import { FaClock, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa'
import './Contact.css'

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for contacting us! We will get back to you soon.");
  }

  return (
    <section className="contact-section">
      <Container>
        <div className="text-center mb-5">
          <h2 className="section-title">Get In Touch</h2>
          <p className="text-muted">We'd love to hear from you</p>
        </div>

        <Row className="justify-content-center mb-5">
          {/* STORE TIMING */}
          <Col md={4} className="mb-4">
            <div className="info-card">
              <FaClock className="info-icon" />
              <h3 className="info-title">Opening Hours</h3>
              <p className="info-text">Mon – Sat: <span className="info-highlight">10AM – 7PM</span></p>
              <p className="info-text">Sunday: <span className="closed">Closed</span></p>
            </div>
          </Col>

          {/* LOCATION */}
          <Col md={4} className="mb-4">
            <div className="info-card">
              <FaMapMarkerAlt className="info-icon" />
              <h3 className="info-title">Visit Us</h3>
              <p className="info-text">The Glam Beauty Parlour</p>
              <p className="info-text">Gokul Road, Nehru Nagar</p>
              <p className="info-highlight">Hubballi, Karnataka</p>
            </div>
          </Col>

          {/* CONTACT */}
          <Col md={4} className="mb-4">
            <div className="info-card">
              <FaPhoneAlt className="info-icon" />
              <h3 className="info-title">Contact Info</h3>
              <p className="info-text"><FaPhoneAlt className="me-2" /> +91 98765 43210</p>
              <p className="info-text"><FaEnvelope className="me-2" /> info@theglam.com</p>
            </div>
          </Col>
        </Row>

        <Row className="mt-5">
          {/* MAP */}
          <Col lg={6} className="mb-5 mb-lg-0">
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3847.653846282062!2d75.1209633148496!3d15.340986789333934!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb8d72855555555%3A0x5555555555555555!2sHubballi%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                className="map-frame"
                allowFullScreen=""
                loading="lazy"
                title="Google Maps"
              ></iframe>
            </div>
          </Col>

          {/* CONTACT FORM */}
          <Col lg={6}>
            <div className="contact-form-wrapper">
              <h3 className="info-title text-start mb-4">Send us a Message</h3>
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Control type="text" placeholder="Your Name" required />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Control type="email" placeholder="Your Email" required />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Control type="text" placeholder="Subject" />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Control as="textarea" rows={4} placeholder="Message" required />
                </Form.Group>
                <Button type="submit" className="btn-primary-pink w-100">Send Message</Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Contact
