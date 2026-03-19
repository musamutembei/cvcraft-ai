function Pricing() {
  return (
    <section className="pricing">
     <div className="container">
      <h2>Simple Pricing</h2>

      <div className="pricing-cards">

        <div className="card">
          <h3>Free</h3>
          <p className="price">$0</p>
          <ul>
            <li>Basic templates</li>
            <li>Limited downloads</li>
          </ul>
          <button className="btn-secondary">Get Started</button>
        </div>

        <div className="card highlight">
          <h3>Pro</h3>
          <p className="price">$9/mo</p>
          <ul>
            <li>Premium templates</li>
            <li>Unlimited downloads</li>
            <li>AI suggestions</li>
          </ul>
          <button className="btn-primary">Upgrade</button>
        </div>

      </div>
      </div>
    </section>
  );
}

export default Pricing;