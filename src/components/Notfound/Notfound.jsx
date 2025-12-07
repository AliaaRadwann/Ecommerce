import React from "react";
import { Link } from "react-router-dom";
import Logo from "../Logo/Logo";

export default function Notfound() {
  return (
    <section className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="text-center">
        <div className="mb-4 d-flex justify-content-center">
          <Logo />
        </div>

        <h1 className="fw-bolder display-1 text-secondary">404</h1>

        <h2 className="fs-3 fw-bold mb-3">
          Oops! This page is out of fashion.
        </h2>
        <p className="text-muted mb-4">
          The page you are looking for might have been removed <br />
          or is temporarily unavailable (just like last season's collection).
        </p>

        <Link
          to="/"
          className="btn btn-dark btn-lg px-5 rounded-pill shadow-sm"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
