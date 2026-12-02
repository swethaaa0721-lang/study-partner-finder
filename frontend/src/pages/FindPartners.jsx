
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

const students = [
  {
    id: 1,
    name: 'Arun Kumar',
    department: 'Computer Science',
    subject: 'React JS',
    year: '3rd Year',
    icon: '👨‍💻'
  },
  {
    id: 2,
    name: 'Priya',
    department: 'Information Technology',
    subject: 'Python',
    year: '3rd Year',
    icon: '👩‍🎓'
  },
  {
    id: 3,
    name: 'Rahul',
    department: 'Computer Science',
    subject: 'Java',
    year: '2nd Year',
    icon: '👨‍🎓'
  },
  {
    id: 4,
    name: 'Divya',
    department: 'Electronics',
    subject: 'Data Structures',
    year: '3rd Year',
    icon: '👩‍💻'
  }
]

function FindPartners() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const filteredStudents = students.filter((student) =>
    (student.name + student.department + student.subject)
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <div className="partners-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Go Back
      </button>

      <div className="page-heading">
        <h1>Find Your Study Partner</h1>
        <p>Explore students and connect with your learning community.</p>
      </div>

      <input
        className="search-input"
        type="text"
        placeholder="Search by name, department or subject..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="card-container">
        {filteredStudents.length > 0 ? (
          filteredStudents.map((student) => (
            <div className="student-card" key={student.id}>
              <div className="student-avatar">{student.icon}</div>

              <h3>{student.name}</h3>
              <p>{student.department}</p>

              <div className="student-details">
                <span>📚 {student.subject}</span>
                <span>🎓 {student.year}</span>
              </div>

              <Link to={`/profile/${student.id}`}>
                <button className="primary-btn full-btn">
                  View Profile
                </button>
              </Link>
            </div>
          ))
        ) : (
          <p>No students found. Try another search.</p>
        )}
      </div>
    </div>
  )
}

export default FindPartners