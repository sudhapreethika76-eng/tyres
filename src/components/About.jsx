import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.jpg';
import image1 from '../assets/images/a1.avif';
import image2 from '../assets/images/a2.jpg';
import image3 from '../assets/images/a3.jpg';


function About() {
  return (
    <>
    
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'blue'}}
      >
        <div className="container-fluid">
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              style={{ width: '45px', height: '45px', borderRadius: '10px' }}
            />
          TYREMASTER
          </Link>

          <button
            className="navbar-toggler bg-white"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav">
              <li className="nav-item mx-1">
                <Link to="/" className="nav-link text-white">Home</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/products" className="nav-link text-white">Shop</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/Service" className="nav-link text-white">Service</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/about" className="nav-link text-white">About Us</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/contact" className="nav-link text-white">Contact Us</Link>
              </li>
            
          
        

      

      {/* Search Bar */}
        <li className="nav-item mx-2 mb-3 px-2">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        
        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
      

      
      <h1 className="mt-3">About TYREMASTER</h1>
          <p>
            
            Safety, performance, and durability are our core values.
          </p>


      
   
        
      {/* Our Story */}
      <section className="our-story">
        <h2>Our Story</h2>
        <p>
          Founded in 2010, TireMaster has been serving drivers with high-quality tires 
          designed for all terrains. Our mission is to combine safety with performance, 
          ensuring your journey is smooth and reliable.
        </p>
      </section>

      {/* Team / Experts */}
      <section className="team-section">
        <h2>Meet Our Experts</h2>
        <div className="team-grid">
          <div className="team-card">
            <div className="team-img" style={{ backgroundImage: `url(${image1})` }}></div>
            <h3>Jagan</h3>
            <p>Head of Performance Testing</p>
          </div>
          <div className="team-card">
            <div className="team-img" style={{ backgroundImage: `url(${image2})` }}></div>
            <h3>Ravi</h3>
            <p>Customer Care Manager</p>
          </div>
          <div className="team-card">
            <div className="team-img" style={{ backgroundImage: `url(${image3})` }}></div>
            <h3>Ragu</h3>
            <p>Quality Assurance Specialist</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose">
        <h2>Why Choose TireMaster?</h2>
        <div className="why-grid">
          <div className="why-card">
            <h3>High Performance</h3>
            <p>Tires engineered for all terrains and maximum grip.</p>
          </div>
          <div className="why-card">
            <h3>Durability</h3>
            <p>Long-lasting tires tested under harsh conditions.</p>
          </div>
          <div className="why-card">
            <h3>Expert Support</h3>
            <p>24/7 assistance to help you choose the right tires.</p>
          </div>
        </div>
      </section>
 


        

      
          <section className="testimonials" id="testimonials">
        <h2>What Our Customers Say</h2>
        <div className="testimonial-grid">
          <div className="testimonial-card">
            <p>"Excellent service and high-quality tires. My car rides smoothly now!"</p>
            <span>- Ramesh K.</span>
          </div>
          <div className="testimonial-card">
            <p>"Fast installation, friendly staff, and fair prices. Highly recommend!"</p>
            <span>- Priya S.</span>
          </div>
          <div className="testimonial-card">
            <p>"The tire performance is amazing, especially on wet roads. Very satisfied."</p>
            <span>- Anil T.</span>
          </div>
        </div>
      </section>
          















    
<br></br>




    <footer className="footer">
      <div className="footer-container">
        {/* Brand */}
        <div className="footer-brand">
          <h2>TireMaster</h2>
          <p>Premium tires for every road, every ride.</p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#featured">Products</a></li>
            <li><a href="#highlights">Services</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-contact">
          <h3>Contact</h3>
          <p>📞 +91 9360814468</p>
          <p>✉️ tiremaster@.com</p>
          <p>📍 12/342 kambar Street, Salem, India</p>
        </div>

        {/* Social Media */}
        <div className="footer-social">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="#"><i className="icon">📘</i></a>
            <a href="#"><i className="icon">📸</i></a>
            <a href="#"><i className="icon">🐦</i></a>
            <a href="#"><i className="icon">💬</i></a>
          </div>
        </div>
      </div>

      {/* Newsletter (Optional Classic) */}
      <div className="footer-newsletter">
        <p>Subscribe for latest offers and updates:</p>
        <input type="email" placeholder="Enter your email" />
        <button>Subscribe</button>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p>&copy; 2026 TireMaster. All rights reserved.</p>
      </div>
    </footer>
  
        


</>

  );
}

export default About;
