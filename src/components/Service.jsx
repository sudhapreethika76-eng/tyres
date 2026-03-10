import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.jpg';


function Service() {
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
      

      
      


      <br></br>    
    


<h1>Our Tire Services</h1>
        <p>
          Professional tire care for safety, durability, and performance.
        </p>



    <div className="service-page">

      

      {/* Services */}
      <section className="service-container">

        <div className="service-card">
          <h3>Tire Installation</h3>
          <p>
            Expert installation ensuring perfect fit and balance for your
            vehicle.
          </p>
        </div>

        

        <div className="service-card">
          <h3>Tire Rotation</h3>
          <p>
            Regular rotation helps tires wear evenly and increases lifespan.
          </p>
        </div>

        <div className="service-card">
          <h3>Puncture Repair</h3>
          <p>
            Quick and reliable puncture repair to keep you back on the road.
          </p>
        </div>

        <div className="service-card">
          <h3>Wheel Balancing</h3>
          <p>
            Proper balancing reduces vibration and ensures smooth driving.
          </p>
        </div>

        <div className="service-card">
          <h3>Tire Replacement</h3>
          <p>
            High-quality tire replacement for safety and better performance.
          </p>
        </div>

      </section>


      {/* Why Choose Us */}
      <section className="why-section">

        <h2>Why Choose TireMaster</h2>

        <div className="why-grid">

          <div className="why-box">
            <h3>Premium Quality</h3>
            <p>We provide only trusted tire brands with warranty.</p>
          </div>

          <div className="why-box">
            <h3>Expert Technicians</h3>
            <p>Our professionals ensure safe and precise service.</p>
          </div>

          <div className="why-box">
            <h3>Affordable Pricing</h3>
            <p>Best tire services at competitive prices.</p>
          </div>

          <div className="why-box">
            <h3>Quick Service</h3>
            <p>Fast service so you can get back on the road quickly.</p>
          </div>

        </div>

      </section>


      {/* Service Process */}
      <section className="process-section">

        <h2>Our Service Process</h2>

        <div className="process-container">

          <div className="process-step">
            <span>1</span>
            <p>Select Service</p>
          </div>

          <div className="process-step">
            <span>2</span>
            <p>Vehicle Inspection</p>
          </div>

          <div className="process-step">
            <span>3</span>
            <p>Tire Service</p>
          </div>

          <div className="process-step">
            <span>4</span>
            <p>Safe Drive</p>
          </div>

        </div>

      </section>


      {/* Call to Action */}
      <section className="service-cta">
        <h2>Need Tire Service Today?</h2>
        <p>Visit our shop or contact us for professional tire care.</p>
        <button className="service-btn">Book Service</button>
      </section>

    </div>
  


















    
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

export default Service;
