
import { useNavigate, useParams } from 'react-router-dom'

const students = [
  { id: 1, name: 'Arun Kumar', department: 'Computer Science', subject: 'React JS', year: '3rd Year', icon: '👨‍💻' },
  { id: 2, name: 'Priya', department: 'Information Technology', subject: 'Python', year: '3rd Year', icon: '👩‍🎓' },
  { id: 3, name: 'Rahul', department: 'Computer Science', subject: 'Java', year: '2nd Year', icon: '👨‍🎓' },
  { id: 4, name: 'Divya', department: 'Electronics', subject: 'Data Structures', year: '3rd Year', icon: '👩‍💻' }
]

function Profile() {
  const navigate = useNavigate()
  const { id } = useParams()

  const student = students.find((item) => item.id === Number(id))

  if (!student) {
    return (
      <div className="form-page">
        <div className="form-card">
          <h2>Student Not Found</h2>
          <button className="primary-btn" onClick={() => navigate('/find')}>
            Find Students
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="form-page">
      <div className="profile-card">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back to Students
        </button>

        <div className="student-avatar">{student.icon}</div>

        <h1>{student.name}</h1>
        <p>{student.department}</p>

        <div className="profile-details">
          <p><strong>Department:</strong> {student.department}</p>
          <p><strong>Year:</strong> {student.year}</p>
          <p><strong>Interested Subject:</strong> {student.subject}</p>
        </div>

        <button
          className="primary-btn full-btn"
          onClick={() => alert('Connection request feature will be added later!')}
        >
          Connect with Student
        </button>
      </div>
    </div>
  )
}

export default Profile