import React from 'react';
import { Link } from 'react-router-dom';

import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

import icon from '../assets/images/icon.jpg';
import image1 from '../assets/images/c2.jpg';
import image2 from '../assets/images/c3.jpg';
import image3 from '../assets/images/c4.jpg';
import image4 from '../assets/images/c5.avif';
import image5 from '../assets/images/c6.jpg';
import image6 from '../assets/images/c7.jpg';
import image7 from '../assets/images/c8.jpg';
import image8 from '../assets/images/c9.avif';
import image9 from '../assets/images/c10.jpg';
import image10 from '../assets/images/c11.avif';
import image11 from '../assets/images/c12.jpg';
import image12 from '../assets/images/c13.jpg';

function Products() {

const products = [
  { name: "All-Terrain Master", price: "$130", desc: "Perfect for off-road adventures", img: image1 },
  { name: "Performance Pro", price: "$150", desc: "High grip for smooth rides", img: image2 },
  { name: "Eco Saver Tire", price: "$110", desc: "Fuel-efficient city tire", img: image3 },
  { name: "Rain Grip Extreme", price: "$140", desc: "Maximum grip on wet roads", img: image4 },
  { name: "Heavy Duty Truck", price: "$180", desc: "Durable tire for trucks", img: image5 },
  { name: "Sport Racer", price: "$160", desc: "High speed performance tire", img: image6 },
  { name: "Winter Snow Master", price: "$170", desc: "Safe driving in snow & ice", img: image7 },
  { name: "All-Weather Pro", price: "$150", desc: "Reliable in all seasons", img: image8 },
  { name: "Eco Light Tire", price: "$120", desc: "Lightweight and fuel saver", img: image9 },
  { name: "Adventure XT", price: "$155", desc: "Perfect for SUVs & 4x4", img: image10 },
  { name: "Urban Comfy", price: "$125", desc: "Comfortable city driving", img: image11 },
  { name: "Pro Grip XL", price: "$165", desc: "Maximum traction on roads", img: image12 }
];

return (
<>
  
{/* Navbar */}

<nav className="navbar navbar-expand-lg px-4 shadow-sm" style={{backgroundColor:'blue'}}>
<div className="container-fluid">

<Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
<img
src={icon}
alt="logo"
className="img-fluid me-2"
style={{width:'45px',height:'45px',borderRadius:'10px'}}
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

{/* Search */}

<li className="nav-item mx-2 mb-3 px-2">
<form className="d-flex">
<input className="form-control" type="search" placeholder="Search..." />
</form>
</li>

{/* Login */}

<li className="nav-item mx-2">
<Link to="/login" className="btn btn-primary fw-bold px-3 py-1">
Login
</Link>
</li>

</ul>
</div>
</div>
</nav>

<br/>

{/* Products Section */}

<div className="products-page">

<section className="products-hero">
<h1>Our Tire Collection</h1>
<p>
Choose the perfect tires for your vehicle. High performance, durability, and safety guaranteed.
</p>
</section>

<section className="products-grid">

{products.map((product,index)=>(
<div className="product-card" key={index}>

<img
src={product.img}
alt={product.name}
className="product-img"
/>

<h3>{product.name}</h3>
<p className="price">{product.price}</p>
<p>{product.desc}</p>

<a href="#" className="btn-small">Buy Now</a>

</div>
))}

</section>
</div>

<br/>

{/* Footer */}

<footer className="footer">

<div className="footer-container">

<div className="footer-brand">
<h2>TireMaster</h2>
<p>Premium tires for every road, every ride.</p>
</div>

<div className="footer-links">
<h3>Quick Links</h3>
<ul>
<li><a href="#">Home</a></li>
<li><a href="#">Products</a></li>
<li><a href="#">Services</a></li>
<li><a href="#">Contact</a></li>
</ul>
</div>

<div className="footer-contact">
<h3>Contact</h3>
<p>📞 +91 9360814468</p>
<p>✉️ tiremaster@.com</p>
<p>📍 12/342 Kambar Street, Salem, India</p>
</div>

<div className="footer-social">
<h3>Follow Us</h3>

<div className="social-icons">
<a href="#">📘</a>
<a href="#">📸</a>
<a href="#">🐦</a>
<a href="#">💬</a>
</div>

</div>

</div>

<div className="footer-newsletter">
<p>Subscribe for latest offers and updates:</p>
<input type="email" placeholder="Enter your email"/>
<button>Subscribe</button>
</div>

<div className="footer-bottom">
<p>© 2026 TireMaster. All rights reserved.</p>
</div>

</footer>

</>
);
}

export default Products;