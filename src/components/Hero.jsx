function Hero() {
  return (
    <section className="hero">
      <div className="container">
      <div className="hero-content ">
        
        <h1>
          Build a Professional Resume <br />
          in Minutes with AI
        </h1>

        <p>
          Create job-winning resumes tailored to your skills and industry — 
          no design skills needed.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary">Get Started Free</button>
          <button className="btn-secondary">View Demo</button>
        </div>

      </div>

      <div className="hero-image">
        <div className="resume-card">
          <h3>Musa Mutembei</h3>
          <p>Frontend Developer</p>
          <ul>
            <li>✔ Built modern web apps</li>
            <li>✔ React & JavaScript expert</li>
            <li>✔ 3+ years experience</li>
          </ul>
        </div>
       </div>
      </div>
    </section>
  );
}

export default Hero;