
import { Link, useNavigate } from 'react-router-dom'

function Register() {
  const navigate = useNavigate()

  return (
    <div className="form-page">
      <div className="form-card">
        <button className="back-btn" onClick={() => navigate('/')}>
          ← Back to Home
        </button>

        <div className="card-icon">🎓</div>
        <h2>Create Account</h2>
        <p>Join our student learning community.</p>

        <form onSubmit={(e) => {
          e.preventDefault()
          navigate('/find')
        }}>
          <label>Full Name</label>
          <input type="text" placeholder="Enter your name" required />

          <label>Email Address</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Department</label>
          <input type="text" placeholder="Example: Computer Science" required />

          <label>Password</label>
          <input type="password" placeholder="Create password" required />

          <button className="primary-btn full-btn" type="submit">
            Register
          </button>
        </form>

        <p className="form-footer">
          Already registered? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  )
}

export default Register