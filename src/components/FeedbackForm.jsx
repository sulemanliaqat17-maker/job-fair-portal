import React, { useState } from 'react'

function FeedbackForm() {

  const [formData, setFormData] = useState({
    name: '',
    rating: '',
    message: '',
  })

  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(null)

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()

    let newErrors = {}

    if (formData.name.trim() === '') newErrors.name = 'Name is required'
    if (formData.rating === '') newErrors.rating = 'Please select a rating'
    if (formData.message.trim() === '') newErrors.message = 'Please write something'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
    } else {
      setErrors({})
      setSubmitted(formData)
      setFormData({ name: '', rating: '', message: '' })
    }
  }

  return (
    <div style={styles.container}>
      <h2>Feedback Form</h2>

      <form onSubmit={handleSubmit} style={styles.form}>

        <label style={styles.label}>Your Name</label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
          style={styles.input}
        />
        {errors.name && <p style={styles.error}>{errors.name}</p>}

        <label style={styles.label}>Rating</label>
        <select
          name="rating"
          value={formData.rating}
          onChange={handleChange}
          style={styles.input}
        >
          <option value="">-- Select Rating --</option>
          <option value="5">5 - Excellent</option>
          <option value="4">4 - Good</option>
          <option value="3">3 - Average</option>
          <option value="2">2 - Poor</option>
          <option value="1">1 - Very Poor</option>
        </select>
        {errors.rating && <p style={styles.error}>{errors.rating}</p>}

        <label style={styles.label}>Your Feedback</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Write your feedback..."
          style={{ ...styles.input, height: '90px', resize: 'vertical' }}
        />
        {errors.message && <p style={styles.error}>{errors.message}</p>}

        <button type="submit" style={styles.submitBtn}>Submit Feedback</button>

      </form>

      {submitted && (
        <div style={styles.successBox}>
          <h3>Thanks for your feedback!</h3>
          <p><b>Name:</b> {submitted.name}</p>
          <p><b>Rating:</b> {submitted.rating} / 5</p>
          <p><b>Feedback:</b> {submitted.message}</p>
        </div>
      )}

    </div>
  )
}

const styles = {
  container: {
    padding: '20px 30px',
    maxWidth: '450px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    marginTop: '12px',
    fontWeight: 'bold',
    fontSize: '14px',
  },
  input: {
    marginTop: '5px',
    padding: '9px',
    fontSize: '14px',
    border: '1px solid #ccc',
    borderRadius: '5px',
  },
  error: {
    color: 'red',
    fontSize: '12px',
    margin: '3px 0 0 0',
  },
  submitBtn: {
    marginTop: '20px',
    padding: '10px',
    backgroundColor: '#1a1a2e',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '15px',
    cursor: 'pointer',
  },
  successBox: {
    marginTop: '20px',
    padding: '15px',
    backgroundColor: '#eaffea',
    border: '1px solid #b2dfdb',
    borderRadius: '8px',
  }
}

export default FeedbackForm