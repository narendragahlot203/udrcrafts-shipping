import Navbar from "./Navbar";
import {Link} from "react-router-dom";

function Welcome (){
    return(
        <>
        <Navbar/>

<div className="hero">
    <div className="hero-left">

        <h1>Become a<span>Shipping Partner</span>
        <br/> 
        with UdrCrafts
        
        
        </h1>

        <p>Deliver on your schedule.Earn weekly.
            Grow with india 's fastest growing logistics const
            network     </p>
            <Link to="/register"><button className="hero-btn">Register</button></Link>


    </div>
    <div className="hero-right">
        <img src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=700"
        alt="Delivery"/>


    </div>
    
    
    </div>        
    <section className="features">

  <h2>Why Partners Choose Us</h2>

  <div className="feature-grid">

    <div className="feature-card">
      <h3>💰 Earn ₹25,000–₹50,000/month</h3>
      <p>Weekly payouts directly to your bank account.</p>
    </div>

    <div className="feature-card">
      <h3>⏰ Flexible Working Hours</h3>
      <p>Work whenever you want. Full-time or Part-time.</p>
    </div>

    <div className="feature-card">
      <h3>🛡 Free Accident Insurance</h3>
      <p>Insurance for every active delivery partner.</p>
    </div>

    <div className="feature-card">
      <h3>📍 Deliver Near Your Home</h3>
      <p>Get orders within your nearby area.</p>
    </div>

  </div>

</section>

<section className="steps">

  <h2>Three Steps. That's It.</h2>

  <div className="step-grid">

    <div className="step-card">
      <h1>01</h1>
      <h3>Sign up in 5 minutes</h3>
      <p>Fill your details and upload your documents.</p>
    </div>

    <div className="step-card">
      <h1>02</h1>
      <h3>Get Verified</h3>
      <p>Our team reviews your KYC within 24 hours.</p>
    </div>

    <div className="step-card">
      <h1>03</h1>
      <h3>Start Delivering</h3>
      <p>Go online and start earning every week.</p>
    </div>

  </div>

</section>

<section className="cta">

  <div className="cta-box">
    <div>
      <h2>Ready to ride with UdrCrafts?</h2>
      <p>
        Join thousands of partners earning more with less hassle.
      </p>
    </div>

    <div>
      <Link to="/register"><button className="hero-btn">Register</button></Link>
    <Link to="/login"> <button className="login-btn">Login</button></Link>
    </div>
  </div>

</section>

<footer className="footer">

  <div className="footer-grid">

    <div>
      <h2>UdrCrafts</h2>
      <p>India's trusted shipping partner network.</p>
    </div>

    <div>
      <h3>Quick Links</h3>
      <p>Home</p>
      <p>Become a Partner</p>
      <p>Partner Login</p>
    </div>

    <div>
      <h3>Support</h3>
      <p>1800-123-4567</p>
      <p>partners@udrcrafts.com</p>
      <p>Bengaluru, India</p>
    </div>

    <div>
      <h3>Legal</h3>
      <p>Terms & Conditions</p>
      <p>Privacy Policy</p>
      <p>Partner Code of Conduct</p>
    </div>

  </div>

</footer>
        
        
        
        
        </>
    )
}

export default Welcome;