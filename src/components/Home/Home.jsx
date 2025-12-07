import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';

export default function Home() {
  return (
    <>
      <header className={styles.heroHeader}>
        <div className="container h-100">
          <div className="row h-100 align-items-center">
            
            {/* النصوص */}
            <div className="col-md-6 text-center text-md-start z-1">
              <span className={`${styles.textMain} ${styles.letterSpacing} text-uppercase fw-bold mb-2 d-block`}>
                New Collection
              </span>
              <h1 className="display-3 fw-bolder text-dark my-3">
                Simple is the <br /> New <span className={styles.textMain}>Luxury.</span>
              </h1>
              <p className="text-secondary fs-5 mb-5 w-75 mx-auto mx-md-0">
                Discover minimal fashion that speaks volumes. 
                Elegant styles curated just for you.
              </p>
              <Link 
                to="/products" 
                className={`btn btn-dark btn-lg px-5 py-3 shadow-lg ${styles.btnCustom}`}
              >
                Shop Now
              </Link>
            </div>

            {/* الصورة الجديدة (رابط Unsplash دائم) */}
            <div className="col-md-6 h-100 d-none d-md-flex align-items-center justify-content-end">
              <img 
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop" 
                alt="Fashion Model" 
                className={styles.heroImage} 
              />
            </div>

          </div>
        </div>
      </header>

      {/* شريط المميزات */}
      <section className="py-4 border-top bg-white">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-4 mb-3 mb-md-0">
              <i className="fa-solid fa-truck-fast text-secondary fs-4 mb-2"></i>
              <h6 className="fw-bold text-uppercase">Free Shipping</h6>
              <small className="text-muted">On orders over 500 EGP</small>
            </div>
            <div className="col-md-4 mb-3 mb-md-0">
              <i className="fa-solid fa-rotate-left text-secondary fs-4 mb-2"></i>
              <h6 className="fw-bold text-uppercase">Fast Delivery</h6>
              <small className="text-muted">Receive within 3 days</small>
            </div>
            <div className="col-md-4">
              <i className="fa-solid fa-shield-halved text-secondary fs-4 mb-2"></i>
              <h6 className="fw-bold text-uppercase">Secure Payment</h6>
              <small className="text-muted">100% secure checkout</small>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}