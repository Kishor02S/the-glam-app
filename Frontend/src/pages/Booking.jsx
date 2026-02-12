import { useState } from 'react'
import { Container, Form, Button, Row, Col } from 'react-bootstrap'
import './Booking.css'

const Booking = () => {
  const [data, setData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    note: ''
  })
  const [loading, setLoading] = useState(false);

  const handleChange = e =>
    setData({ ...data, [e.target.name]: e.target.value })

  const submit = async e => {
    e.preventDefault()
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })

      if (response.ok) {
        alert('Booking Submitted Successfully! We will confirm via phone.')
        setData({ name: '', email: '', phone: '', service: '', date: '', note: '' })
      } else {
        alert('Failed to submit booking. Please try again.')
      }
    } catch (error) {
      console.error(error);
      alert('Error connecting to server.')
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="booking-section">
      <Container className="booking-container">
        <div className="booking-card">
          <h2 className="booking-title">Book Your Appointment</h2>
          <p className="booking-subtitle">Fill in the details below and we will get back to you.</p>

          <Form onSubmit={submit}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-4">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control
                    name="name"
                    value={data.name}
                    onChange={handleChange}
                    placeholder="e.g. Aditi Rao"
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-4">
                  <Form.Label>Phone Number</Form.Label>
                  <Form.Control
                    name="phone"
                    value={data.phone}
                    onChange={handleChange}
                    placeholder="e.g. 9876543210"
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-4">
                  <Form.Label>Email Address (Optional)</Form.Label>
                  <Form.Control
                    name="email"
                    type="email"
                    value={data.email}
                    onChange={handleChange}
                    placeholder="e.g. aditi@example.com"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-4">
                  <Form.Label>Service Required</Form.Label>
                  <Form.Select
                    name="service"
                    value={data.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a Service</option>
                    <option value="Facial">Facial</option>
                    <option value="Haircut">Haircut</option>
                    <option value="Hair Spa">Hair Spa</option>
                    <option value="Waxing">Waxing</option>
                    <option value="Pedicure/Manicure">Pedicure/Manicure</option>
                    <option value="Bridal Makeup">Bridal Makeup</option>
                    <option value="Other">Other</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-4">
              <Form.Label>Preferred Date & Time</Form.Label>
              <Form.Control
                name="date"
                type="datetime-local"
                value={data.date}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Special Requests / Notes</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="note"
                value={data.note}
                onChange={handleChange}
                placeholder="Any allergies or specific requirements?"
              />
            </Form.Group>

            <Button type="submit" className="btn-primary-pink w-100 py-3" disabled={loading}>
              {loading ? 'Submitting...' : 'Confirm Booking'}
            </Button>
          </Form>
        </div>
      </Container>
    </section>
  )
}

export default Booking
