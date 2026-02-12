import React, { useEffect, useState } from 'react'
import { Container, Table, Button } from 'react-bootstrap'
import './Admin.css'

const AdminDashboard = () => {
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    fetchBookings();
  }, [])

  const fetchBookings = () => {
    fetch('http://localhost:5000/api/bookings')
      .then(res => res.json())
      .then(data => setBookings(data))
      .catch(err => console.error(err))
  }

  const deleteBooking = (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;

    fetch(`http://localhost:5000/api/bookings/${id}`, {
      method: 'DELETE'
    })
      .then(res => res.json())
      .then(() => {
        setBookings(bookings.filter(b => b._id !== id));
        alert("Booking deleted successfully");
      })
      .catch(err => console.error("Error deleting:", err));
  }

  return (
    <Container className="admin-container">
      <h2 className="admin-title">Admin Dashboard</h2>

      {bookings.length === 0 ? (
        <div className="empty-state">
          <h4>No Bookings Found</h4>
          <p>New bookings will appear here.</p>
        </div>
      ) : (
        <div className="table-responsive">
          <Table hover>
            <thead>
              <tr>
                <th>Date / Time</th>
                <th>Name</th>
                <th>Service</th>
                <th>Phone</th>
                <th>Note</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b._id}>
                  <td>
                    {new Date(b.date).toLocaleString('en-IN', {
                      dateStyle: 'medium',
                      timeStyle: 'short'
                    })}
                  </td>
                  <td>
                    {b.name}
                    {b.email && <div style={{ fontSize: '0.8rem', color: '#888' }}>{b.email}</div>}
                  </td>
                  <td><span className="fw-bold text-pink">{b.service}</span></td>
                  <td>{b.phone}</td>
                  <td style={{ maxWidth: '200px', fontSize: '0.9rem' }}>{b.note || '-'}</td>
                  <td>
                    <Button
                      size="sm"
                      className="btn-delete"
                      onClick={() => deleteBooking(b._id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}
    </Container>
  )
}

export default AdminDashboard
