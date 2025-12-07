import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom';
import Logo from '../Logo/Logo'
import styles from './Navbar.module.css'
import { userContext } from '../../context/userContext';
import { useContext } from 'react';
import { cartContext } from '../../context/cartContext';



export default function Navbar() {
  let { isLogin, setLogin } = useContext(userContext); 
  const navigate = useNavigate();
  let {cartNumber} = useContext(cartContext)

    function logOut(){
    localStorage.removeItem('userToken');
    setLogin(null);  //modify isLogin 
    navigate('/login')
  }


  function handleLogout() {
    if (setLogin) setLogin(null); 
    localStorage.removeItem('userToken'); 
    navigate('/login');
  }

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-white navbar-light fixed-top py-3 border-bottom shadow-sm">
        <div className="container">
          <NavLink className="navbar-brand" to="/">
            <Logo />
          </NavLink>
          
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
            <span className="navbar-toggler-icon"></span>
          </button>
          
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink className={`nav-link px-3 ${styles.navLink}`} to="/">Home</NavLink>
              </li>
              
              {isLogin && (
                <>
                  <li className="nav-item">
                    <NavLink className={`nav-link px-3 ${styles.navLink}`} to="/products">Collection</NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className={`nav-link px-3 ${styles.navLink}`} to="/brands">Brands</NavLink>
                  </li>
                </>
              )}
            </ul>

            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center d-flex flex-row gap-3">
              
              {isLogin ? (
                <>
                    <li className="nav-item position-relative">
                    <NavLink className="nav-link" to="/carts">
                      <i className="fa-solid fa-bag-shopping fs-5"></i>
                      <span className="position-absolute top-0 start-100 translate-middle badge rounded-circle bg-danger p-1">{cartNumber}</span>
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <span onClick={()=>{logOut()}} className="nav-link cursor-pointer" style={{cursor: 'pointer'}}>
                      Logout
                    </span>
                  </li>
                </>
              ) : (
                <>
                  <li className="nav-item">
                    <NavLink className={`nav-link ${styles.navLink}`} to="/login">Login</NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="btn btn-dark rounded-pill px-4 text-white btn-sm" to="/register">Register</NavLink>
                  </li>
                </>
              )}
              
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
