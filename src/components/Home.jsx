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


function Home() {


  const featuredTires = [
    { name: "All-Terrain Master", price: "$130", img: image2 },
    { name: "Performance Pro", price: "$150", img: image3 },
    { name: "Eco Saver Tire", price: "$110", img: image4 },
    
  ];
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
    

    <section
  className="text-center text-white d-flex align-items-center justify-content-center"
  style={{
    backgroundImage: `url(${image1})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    height: '90vh',
    position: 'relative',
  }}
>
  {/* Overlay */}
  <div
    style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0,0,0,0.5)', // semi-transparent black
      zIndex: 1,
    }}
  ></div>

  {/* Text Content */}
  <div style={{ position: 'relative', zIndex: 2 }}>
    <h4 style={{ color: '#f43939', fontWeight: 'bold', fontSize: '2.5rem' }}>
  Drive Safe. Drive Smart.
    </h4>
    <p style={{ color: '#fff', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
     Premium tires for cars, bikes & trucks. Engineered for performance, built for life.
    </p>
    <br></br>
    <Link to="/Products" className="btn">Shop Tires</Link>
  </div>
  
</section>

    

    

    
  
      <section className="featured-collection" id="featured">
        <h2>Featured Tires</h2>
        <div className="featured-grid">
          {featuredTires.map((tire, index) => (
            <div className="featured-card" key={index}>
              <div className="featured-img" style={{ backgroundImage: `url(${tire.img})` }}></div>
              <h3>{tire.name}</h3>
              <p className="price">{tire.price}</p>
              <a href="/products" className="btn-small">Buy Now</a>
            </div>
          ))}
        </div>
      </section>

     {/* Highlights Section */}
<section className="highlights" id="highlights">
  <div className="highlight-card">
    
    <h3>Performance</h3>
    <p>High grip & smooth handling for all terrains.</p>
  </div>

  <div className="highlight-card">

    <h3>Quality</h3>
    <p>Premium materials & tested for durability.</p>
  </div>

  <div className="highlight-card">
    
    <h3>Warranty</h3>
    <p>Up to 5 years of guaranteed service.</p>
  </div>

  <div className="highlight-card">
  
    <h3>Safety</h3>
    <p>Engineered to protect you in all conditions.</p>
  </div>

  <div className="highlight-card">
    
    <h3>Comfort</h3>
    <p>Smooth rides, less vibration, more control.</p>
  </div>

  <div className="highlight-card">

    <h3>Adventure Ready</h3>
    <p>Perfect for SUVs, trucks, and off-road driving.</p>
  </div>
</section>
    
<section className="cta-section">
        <h2>Ready to Upgrade Your Tires?</h2>
        <a href="#contact" className="btn">Book an Appointment</a>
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

export default Home;
