import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.jpg';
import image1 from '../assets/images/c1.jpg';
import image2 from '../assets/images/c2.jpg';
import image3 from '../assets/images/c3.jpg';
import image4 from '../assets/images/c4.jpg';


function Contact() {


  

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
    

    

    

    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <h1>Get in Touch</h1>
        <p>We are here to help! Reach out to us for any inquiries or service requests.</p>
      </section>

      {/* Contact Info & Form */}
      <section className="contact-container">
        {/* Info */}
        <div className="contact-info">
          <div className="info-card">
            <h3>Address</h3>
            <p>12/342 Kambar Street, Salem, India</p>
          </div>
          <div className="info-card">
            <h3>Phone</h3>
            <p>+91 9360814468</p>
          </div>
          <div className="info-card">
            <h3>Email</h3>
            <p>tiremaster@.com</p>
          </div>
        </div>

        {/* Form */}
        <div className="contact-form">
          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Email Address" required />
            <input type="text" placeholder="Subject" required />
            <textarea placeholder="Message" rows="6" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="contact-map">
        <iframe
          title="Tire Shop Location"
          src="https://maps.google.com/maps?q=Salem&t=&z=13&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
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

export default Contact;
