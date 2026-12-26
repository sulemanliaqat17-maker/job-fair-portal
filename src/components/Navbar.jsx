import React from 'react'

function Navbar({ activePage, setActivePage }) {
  return (
    <div style={styles.navbar}>
      <h2 style={styles.logo}>Job Fair 2026</h2>
      <div>
        <button onClick={() => setActivePage('Home')} style={activePage === 'Home' ? styles.activeBtn : styles.btn}>Home</button>
        <button onClick={() => setActivePage('Jobs')} style={activePage === 'Jobs' ? styles.activeBtn : styles.btn}>Jobs</button>
        <button onClick={() => setActivePage('Register')} style={activePage === 'Register' ? styles.activeBtn : styles.btn}>Register</button>
        <button onClick={() => setActivePage('Feedback')} style={activePage === 'Feedback' ? styles.activeBtn : styles.btn}>Feedback</button>
      </div>
    </div>
  )
}

const styles = {
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 30px',
    backgroundColor: '#1a1a2e',
  },
  logo: {
    color: 'white',
    margin: 0,
  },
  btn: {
    marginLeft: '10px',
    padding: '8px 16px',
    backgroundColor: 'transparent',
    color: 'white',
    border: '1px solid white',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  activeBtn: {
    marginLeft: '10px',
    padding: '8px 16px',
    backgroundColor: '#e94560',
    color: 'white',
    border: '1px solid #e94560',
    borderRadius: '5px',
    cursor: 'pointer',
  }
}

export default Navbar