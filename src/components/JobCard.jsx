import React from 'react'

function JobCard({ title, company, location, category }) {
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>{title}</h3>
      <p style={styles.company}>{company}</p>
      <p style={styles.text}>Location: {location}</p>
      <p style={styles.text}>Category: {category}</p>
      <button style={styles.btn}>Apply Now</button>
    </div>
  )
}

const styles = {
  card: {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '15px',
    margin: '10px',
    width: '250px',
    backgroundColor: 'white',
  },
  title: {
    margin: '0 0 8px 0',
    color: '#1a1a2e',
  },
  company: {
    margin: '0 0 5px 0',
    color: '#e94560',
    fontWeight: 'bold',
  },
  text: {
    margin: '3px 0',
    color: '#555',
    fontSize: '14px',
  },
  btn: {
    marginTop: '10px',
    padding: '8px 0',
    width: '100%',
    backgroundColor: '#1a1a2e',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  }
}

export default JobCard