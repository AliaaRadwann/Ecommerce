import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../Logo/Logo';

export default function Footer() {
  return (
    <footer className="bg-light pt-5 pb-3 border-top mt-5">
      <div className="container">
        <div className="row g-4 justify-content-between">
          

          <div className="col-md-3">
            <div className="mb-3">
                <Link to="/"> <Logo /> </Link>
            </div>
            <p className="text-secondary font-sm">
              Trendify is your go-to destination for the latest fashion trends. 
              We provide high-quality clothing with a touch of modern style.
            </p>
          </div>


          <div className="col-md-2">
            <h6 className="fw-bold mb-3">Shop</h6>
            <ul className="list-unstyled text-secondary">
              <li className="mb-2"><Link to="/products" className="text-decoration-none text-secondary footer-link">All Products</Link></li>
              <li className="mb-2"><Link to="/brands" className="text-decoration-none text-secondary footer-link">Brands</Link></li>
              <li className="mb-2"><Link to="/categories" className="text-decoration-none text-secondary footer-link">Categories</Link></li>
              <li className="mb-2"><Link to="/sale" className="text-decoration-none text-secondary footer-link">Flash Sale</Link></li>
            </ul>
          </div>


          <div className="col-md-2">
            <h6 className="fw-bold mb-3">Support</h6>
            <ul className="list-unstyled text-secondary">
              <li className="mb-2"><Link to="/profile" className="text-decoration-none text-secondary footer-link">My Account</Link></li>
              <li className="mb-2"><Link to="/cart" className="text-decoration-none text-secondary footer-link">My Cart</Link></li>
              <li className="mb-2"><span className="cursor-pointer footer-link">Terms & Conditions</span></li>
              <li className="mb-2"><span className="cursor-pointer footer-link">Privacy Policy</span></li>
            </ul>
          </div>


          <div className="col-md-4">
            <h6 className="fw-bold mb-3">Get the App</h6>
            <p className="text-secondary font-sm">Download App from App Store or Google Play.</p>
            
            <div className="d-flex gap-2 mb-4">
              <button className="btn btn-dark btn-sm d-flex align-items-center gap-2">
                  <i className="fab fa-apple fa-lg"></i> 
                  <div className="text-start" style={{lineHeight: '1'}}>
                    <small style={{fontSize:'8px'}}>Download on the</small><br/>
                    <span className="fw-bold">App Store</span>
                  </div>
              </button>
              <button className="btn btn-outline-dark btn-sm d-flex align-items-center gap-2">
                  <i className="fab fa-google-play fa-lg"></i>
                  <div className="text-start" style={{lineHeight: '1'}}>
                    <small style={{fontSize:'8px'}}>GET IT ON</small><br/>
                    <span className="fw-bold">Google Play</span>
                  </div>
              </button>
            </div>

            <h6 className="fw-bold mb-2">Payment Partners</h6>
            <div className="d-flex gap-3 text-secondary fs-4">
                <i className="fab fa-cc-visa cursor-pointer hover-main"></i>
                <i className="fab fa-cc-mastercard cursor-pointer hover-main"></i>
                <i className="fab fa-cc-paypal cursor-pointer hover-main"></i>
                <i className="fab fa-cc-amazon-pay cursor-pointer hover-main"></i>
            </div>
          </div>

        </div>

        <hr className="my-4 text-secondary" />


        <div className="d-flex flex-wrap justify-content-between align-items-center">
            <p className="mb-0 text-secondary font-sm">
              © 2025 <span className="fw-bold text-dark">Trendify</span>. All rights reserved.
            </p>
            <div className="d-flex gap-3">
              <i className="fab fa-facebook-f cursor-pointer footer-social"></i>
              <i className="fab fa-twitter cursor-pointer footer-social"></i>
              <i className="fab fa-instagram cursor-pointer footer-social"></i>
              <i className="fab fa-linkedin-in cursor-pointer footer-social"></i>
            </div>
        </div>
      </div>
    </footer>
  );
}