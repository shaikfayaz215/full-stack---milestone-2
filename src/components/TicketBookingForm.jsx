import React, { useState } from 'react';
import './TicketBookingForm.css';

const TicketBookingForm = ({ availableTickets, onBook }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    numberOfTickets: ''
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email ID is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email ID is invalid';
    }

    if (!formData.department.trim()) newErrors.department = 'Department is required';

    const tickets = parseInt(formData.numberOfTickets);
    if (!formData.numberOfTickets) {
      newErrors.numberOfTickets = 'Number of tickets is required';
    } else if (tickets <= 0 || isNaN(tickets)) {
      newErrors.numberOfTickets = 'Must be a positive number';
    } else if (tickets > availableTickets) {
      newErrors.numberOfTickets = `Only ${availableTickets} tickets available`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onBook({
        ...formData,
        numberOfTickets: parseInt(formData.numberOfTickets)
      });
      // form is reset implicitly or explicit if we want
    }
  };

  const handleResetForm = () => {
    setFormData({
      name: '',
      email: '',
      department: '',
      numberOfTickets: ''
    });
    setErrors({});
  };

  return (
    <div className="booking-form-card">
      <h3 className="form-title">Reserve Your Spot</h3>
      <p className="form-subtitle">Fill out the details below to book your tickets.</p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? 'error-input' : ''}
            placeholder="John Doe"
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email ID</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'error-input' : ''}
            placeholder="john.doe@department.edu"
          />
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="department">Department</label>
          <select
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            className={errors.department ? 'error-input' : ''}
          >
            <option value="" disabled>Select your department</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Electrical Engineering">Electrical Engineering</option>
            <option value="Mechanical Engineering">Mechanical Engineering</option>
            <option value="Business Administration">Business Administration</option>
            <option value="Other">Other</option>
          </select>
          {errors.department && <span className="error-message">{errors.department}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="numberOfTickets">Number of Tickets</label>
          <input
            type="number"
            id="numberOfTickets"
            name="numberOfTickets"
            value={formData.numberOfTickets}
            onChange={handleChange}
            min="1"
            max={availableTickets}
            className={errors.numberOfTickets ? 'error-input' : ''}
            placeholder="1"
          />
          {errors.numberOfTickets && <span className="error-message">{errors.numberOfTickets}</span>}
        </div>

        <div className="form-actions">
          <button type="button" className="btn-secondary" onClick={handleResetForm}>
            Reset
          </button>
          <button 
            type="submit" 
            className="btn-primary" 
            disabled={availableTickets === 0}
          >
            {availableTickets === 0 ? 'Sold Out' : 'Confirm Booking'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TicketBookingForm;
