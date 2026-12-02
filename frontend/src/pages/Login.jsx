
import { Link, useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()

  return (
    <div className="form-page">
      <div className="form-card">
        <button className="back-btn" onClick={() => navigate('/')}>
          ← Back to Home
        </button>

        <div className="card-icon">🔐</div>
        <h2>Welcome Back!</h2>
        <p>Login to find your study partner.</p>

        <form onSubmit={(e) => {
          e.preventDefault()
          navigate('/find')
        }}>
          <label>Email Address</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Password</label>
          <input type="password" placeholder="Enter your password" required />

          <button className="primary-btn full-btn" type="submit">
            Login
          </button>
        </form>

        <p className="form-footer">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  )
}

export default Login