import React, { useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import './Services.css'
import Facial from './Facial.jpg'
import Haircut from './Haircut.jpg'
import Hairspa from './Hairspa.jpg'
import Pedicure from './Pedicure.jpg'
import Waxing from './Waxing.jpg'
import Eyebrow from './Eyebrow.jpg'

const Services = () => {
  const services = [
    {
      id: 1,
      name: "Refreshing Facial",
      image: Facial,
      price: "₹400",
      description: "A refreshing facial treatment that cleanses and revitalizes the skin, leaving it soft and glowing.",
      category: "Skin"
    },
    {
      id: 2,
      name: "Clean Up",
      image: Facial,
      price: "₹250",
      description: "Quick yet effective cleanup to remove tan and impurities for instant freshness.",
      category: "Skin"
    },
    {
      id: 3,
      name: "Professional Haircut",
      image: Haircut,
      price: "₹200",
      description: "Expert haircut service designed to match your style and enhance your overall look.",
      category: "Hair"
    },
    {
      id: 4,
      name: "Hair Spa & Color",
      image: Hairspa,
      price: "₹400+",
      description: "Nourishing hair spa and coloring service to improve hair texture, strength, and shine.",
      category: "Hair"
    },
    {
      id: 5,
      name: "Head Massage",
      image: Hairspa,
      price: "₹300",
      description: "Relaxing head massage with essential oils to relieve stress and boost circulation.",
      category: "Hair"
    },
    {
      id: 6,
      name: "Waxing (Full Arms)",
      image: Waxing,
      price: "₹180",
      description: "Gentle and hygienic waxing service that provides smooth and long-lasting results.",
      category: "Body"
    },
    {
      id: 7,
      name: "Pedicure",
      image: Pedicure,
      price: "₹350",
      description: "A relaxing pedicure treatment that cleanses, nourishes, and refreshes your feet.",
      category: "Nails"
    },
    {
      id: 8,
      name: "Manicure",
      image: Pedicure,
      price: "₹300",
      description: "Classic manicure to keep your hands soft and nails perfectly shaped.",
      category: "Nails"
    },
    {
      id: 9,
      name: "Eyebrow Threading",
      image: Eyebrow,
      price: "₹50",
      description: "Precision threading for perfectly defined and shaped eyebrows.",
      category: "Face"
    },
    {
      id: 10,
      name: "Bridal Makeup",
      image: Facial,
      price: "₹5000+",
      description: "Complete bridal makeover package including hair, makeup, and draping for your big day.",
      category: "Makeup"
    },
    {
      id: 11,
      name: "Party Makeup",
      image: Facial,
      price: "₹1500+",
      description: "Glamorous makeup look for parties and special occasions, tailored to your outfit.",
      category: "Makeup"
    },
    {
      id: 12,
      name: "Anti-Aging Facial",
      image: Facial,
      price: "₹800",
      description: "Specialized facial to reduce fine lines and rejuvenate aging skin.",
      category: "Skin"
    },
    {
      id: 13,
      name: "Nail Art",
      image: Pedicure,
      price: "₹500+",
      description: "Creative nail art designs to add a pop of style to your hands.",
      category: "Nails"
    },
    {
      id: 14,
      name: "Body Massage",
      image: Waxing,
      price: "₹1200",
      description: "Full body massage to relax muscles and de-stress your mind and body.",
      category: "Body"
    },
    {
      id: 15,
      name: "Hair Straightening",
      image: Haircut,
      price: "₹3000+",
      description: "Permanent hair straightening for silky, smooth, and frizz-free hair.",
      category: "Hair"
    }
  ];

  // Optional: We can group by category if needed, but for now a grid is fine

  return (
    <section className="services-section">
      <Container>
        <div className="text-center mb-5">
          <h2 className="section-title">Our Premium Services</h2>
          <p className="text-muted">Explore our wide range of beauty treatments</p>
        </div>

        <Row>
          {services.map((service) => (
            <Col lg={4} md={6} className="mb-4" key={service.id}>
              <div className="service-card">
                <div className="service-img-wrapper">
                  <img src={service.image} alt={service.name} className="service-img" />
                </div>
                <div className="service-details">
                  <h4 className="service-name">{service.name}</h4>
                  <p className="service-desc">{service.description}</p>
                  <div className="service-footer">
                    <span className="service-price">{service.price}</span>
                    <Link to="/booking" className="btn-book">Book Now</Link>
                  </div>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export default Services