import React, { useState } from 'react'
import JobCard from './JobCard'

const jobsData = [
  { id: 1, title: 'Frontend Developer', company: 'TechCorp', location: 'Lahore', category: 'IT' },
  { id: 2, title: 'Backend Developer', company: 'SoftHouse', location: 'Karachi', category: 'IT' },
  { id: 3, title: 'UI/UX Designer', company: 'CreativeStudio', location: 'Islamabad', category: 'Design' },
  { id: 4, title: 'Data Analyst', company: 'DataPro', location: 'Faisalabad', category: 'Data' },
  { id: 5, title: 'HR Manager', company: 'PeopleCo', location: 'Lahore', category: 'HR' },
  { id: 6, title: 'React Developer', company: 'WebAgency', location: 'Karachi', category: 'IT' },
]

function JobList() {

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const filtered = jobsData.filter(job => {
    const matchSearch = job.title.toLowerCase().includes(search.toLowerCase()) ||
                        job.company.toLowerCase().includes(search.toLowerCase())
    const matchCategory = category === 'All' || job.category === category
    return matchSearch && matchCategory
  })

  return (
    <div style={styles.container}>
      <h2>Available Jobs</h2>

      <input
        type="text"
        placeholder="Search job or company..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.input}
      />

      <div style={{ marginBottom: '20px' }}>
        {['All', 'IT', 'Design', 'Data', 'HR'].map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            style={category === cat ? styles.activeFilter : styles.filter}
          >
            {cat}
          </button>
        ))}
      </div>

      <div style={styles.grid}>
        {filtered.length > 0 ? (
          filtered.map(job => (
            <JobCard
              key={job.id}
              title={job.title}
              company={job.company}
              location={job.location}
              category={job.category}
            />
          ))
        ) : (
          <p>No jobs found.</p>
        )}
      </div>

    </div>
  )
}

const styles = {
  container: {
    padding: '20px 30px',
  },
  input: {
    padding: '10px',
    width: '300px',
    fontSize: '14px',
    border: '1px solid #ccc',
    borderRadius: '6px',
    marginBottom: '15px',
    display: 'block',
  },
  filter: {
    margin: '4px',
    padding: '6px 14px',
    backgroundColor: '#eee',
    border: 'none',
    borderRadius: '20px',
    cursor: 'pointer',
  },
  activeFilter: {
    margin: '4px',
    padding: '6px 14px',
    backgroundColor: '#1a1a2e',
    color: 'white',
    border: 'none',
    borderRadius: '20px',
    cursor: 'pointer',
  },
  grid: {
    display: 'flex',
    flexWrap: 'wrap',
  }
}

export default JobList