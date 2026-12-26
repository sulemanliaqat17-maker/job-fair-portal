import React, { useState } from 'react'
import Navbar from './components/Navbar'
import JobList from './components/JobList'
import RegistrationForm from './components/RegistrationForm'
import FeedbackForm from './components/FeedbackForm'

function App() {

  const [activePage, setActivePage] = useState('Home')

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', minHeight: '100vh', backgroundColor: '#f4f6f9' }}>

      <Navbar activePage={activePage} setActivePage={setActivePage} />

      {activePage === 'Home' && (
        <div style={{ padding: '60px 30px', textAlign: 'center' }}>
          <h1 style={{ color: '#1a1a2e' }}>Welcome to FAST Job Fair 2026</h1>
          <p style={{ color: '#555', fontSize: '16px' }}>Browse companies, register yourself, and give feedback.</p>
          <button
            onClick={() => setActivePage('Jobs')}
            style={{ marginTop: '20px', padding: '12px 30px', backgroundColor: '#e94560', color: 'white', border: 'none', borderRadius: '6px', fontSize: '15px', cursor: 'pointer' }}
          >
            Browse Jobs
          </button>
        </div>
      )}

      {activePage === 'Jobs' && <JobList />}
      {activePage === 'Register' && <RegistrationForm />}
      {activePage === 'Feedback' && <FeedbackForm />}

    </div>
  )
}

export default App