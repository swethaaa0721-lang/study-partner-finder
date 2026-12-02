
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <span className="tag">LEARN TOGETHER, GROW TOGETHER</span>

          <h1>
            Find Your Perfect <span>Study Partner</span>
          </h1>

          <p>
            Connect with students who share your interests.
            Learn together, exchange ideas and achieve your goals.
          </p>

          <Link to="/find">
            <button className="primary-btn">Find Your Partner →</button>
          </Link>

          <Link to="/register">
            <button className="secondary-btn">Join Now</button>
          </Link>
        </div>

        <div className="hero-image">
          <div className="study-icon">📚</div>
          <h2>Better Together</h2>
          <p>Study • Share • Succeed</p>
        </div>
      </section>

      <section className="section">
        <h2>Why Choose Study Partner Finder?</h2>
        <p className="section-subtitle">
          Everything you need to make learning easier.
        </p>

        <div className="card-container">
          <div className="info-card">
            <div className="card-icon">👥</div>
            <h3>Find Students</h3>
            <p>Discover students with similar subjects and interests.</p>
          </div>

          <div className="info-card">
            <div className="card-icon">📖</div>
            <h3>Learn Together</h3>
            <p>Share knowledge and understand difficult topics.</p>
          </div>

          <div className="info-card">
            <div className="card-icon">🎯</div>
            <h3>Reach Goals</h3>
            <p>Stay motivated and achieve your learning goals.</p>
          </div>
        </div>
      </section>

      <section className="section how-section">
        <h2>How It Works</h2>

        <div className="card-container">
          <div className="info-card">
            <h3>01. Create Account</h3>
            <p>Register with your student details.</p>
          </div>

          <div className="info-card">
            <h3>02. Find Partner</h3>
            <p>Search for students based on your interests.</p>
          </div>

          <div className="info-card">
            <h3>03. Start Learning</h3>
            <p>Connect with your study partner.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home