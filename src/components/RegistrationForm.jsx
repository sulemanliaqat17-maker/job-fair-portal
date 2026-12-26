import React, { useState } from 'react'

function RegistrationForm() {

  const [formData, setFormData] = useState({
    name: '',
    rollNo: '',
    email: '',
    department: '',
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
    if (formData.rollNo.trim() === '') newErrors.rollNo = 'Roll number is required'
    if (formData.email.trim() === '') newErrors.email = 'Email is required'
    else if (!formData.email.includes('@')) newErrors.email = 'Email is not valid'
    if (formData.department.trim() === '') newErrors.department = 'Department is required'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
    } else {
      setErrors({})
      setSubmitted(formData)
      setFormData({ name: '', rollNo: '', email: '', department: '' })
    }
  }

  return (
    <div style={styles.container}>
      <h2>Student Registration</h2>

      <form onSubmit={handleSubmit} style={styles.form}>

        <label style={styles.label}>Full Name</label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
          style={styles.input}
        />
        {errors.name && <p style={styles.error}>{errors.name}</p>}

        <label style={styles.label}>Roll Number</label>
        <input
          name="rollNo"
          value={formData.rollNo}
          onChange={handleChange}
          placeholder="e.g. 00X-0000"
          style={styles.input}
        />
        {errors.rollNo && <p style={styles.error}>{errors.rollNo}</p>}

        <label style={styles.label}>Email</label>
        <input
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="you@nu.edu.pk"
          style={styles.input}
        />
        {errors.email && <p style={styles.error}>{errors.email}</p>}

        <label style={styles.label}>Department</label>
        <input
          name="department"
          value={formData.department}
          onChange={handleChange}
          placeholder="e.g. CS, SE, AI"
          style={styles.input}
        />
        {errors.department && <p style={styles.error}>{errors.department}</p>}

        <button type="submit" style={styles.submitBtn}>Register</button>

      </form>

      {submitted && (
        <div style={styles.successBox}>
          <h3>Registered Successfully!</h3>
          <p><b>Name:</b> {submitted.name}</p>
          <p><b>Roll No:</b> {submitted.rollNo}</p>
          <p><b>Email:</b> {submitted.email}</p>
          <p><b>Department:</b> {submitted.department}</p>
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

export default RegistrationForm
