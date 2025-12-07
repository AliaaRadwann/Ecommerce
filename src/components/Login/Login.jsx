import React, { useState, useContext } from "react";
import Logo from "../Logo/Logo";
import { useFormik } from "formik";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import * as Yup from "yup";
import { userContext } from '../../context/userContext';
import Loader from "../Loader/Loader"; // 1. استدعاء اللودر

export default function Login() {
  let navigate = useNavigate();
  
  // 2. متغير التحميل
  const [isLoading, setIsLoading] = useState(false);

  //validation on form
  let validationSchema = Yup.object({
    email: Yup.string()
      .required("email is required")
      .email("enter valid email"), //check on email
    password: Yup.string()
      .required("password is required")
      .matches(/^[A-Z][a-z0-9]{6,8}$/, "password is not valid"),
  });

  let { isLogin, setLogin } = useContext(userContext);

  async function handlelogin(formdata) {
    setIsLoading(true); 
    try {
      console.log("login", formdata);
      let response = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/signin",
        formdata
      );
      console.log("full response", response);
      console.log("certain response", response.data);
      
      if (response.data.message == "success") {
        localStorage.setItem('userToken', response.data.token)
        setLogin(response.data.token)
        console.log(isLogin)
        setIsLoading(false); 
        navigate("/"); //programmatic routing
      }
    } catch (error) {
      console.log(error);
      setIsLoading(false); 
    }
  }

  let formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: validationSchema,
    onSubmit: handlelogin,
  });

  return (
    <>
      <section className="bg-light py-3 py-md-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5 col-xxl-4">
              <div className="card border border-light-subtle rounded-3 shadow-sm">
                <div className="card-body p-3 p-md-4 p-xl-5">
                  <div className="text-center mb-3 d-flex justify-content-center">
                    <a href="#!">
                      <Logo />
                    </a>
                  </div>
                  <h2 className="fs-6 fw-normal text-center text-secondary mb-4">
                    Enter your details to login
                  </h2>
                  <form action="#!" onSubmit={formik.handleSubmit}>
                    <div className="row gy-2 overflow-hidden">
                      <div className="col-12">
                        <div className="form-floating mb-3">
                          <input
                            type="email"
                            className={`form-control ${
                              formik.touched.email && formik.errors.email
                                ? "is-invalid"
                                : ""
                            }`}
                            name="email"
                            value={formik.values.email}
                            id="email"
                            placeholder="name@example.com"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            required
                          />
                          <label htmlFor="email" className="form-label">
                            Email
                          </label>
                          {formik.touched.email && formik.errors.email ? (
                            <div className="text-danger">
                              {formik.errors.email}
                            </div>
                          ) : null}
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="form-floating mb-3">
                          <input
                            type="password"
                            className={`form-control ${
                              formik.touched.password && formik.errors.password
                                ? "is-invalid"
                                : ""
                            }`}
                            name="password"
                            value={formik.values.password}
                            id="password"
                            placeholder="Password"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            required
                          />
                          <label htmlFor="password">Password</label>
                          {formik.touched.password && formik.errors.password ? (
                            <div className="text-danger">
                              {formik.errors.password}
                            </div>
                          ) : null}
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                            name="iAgree"
                            id="iAgree"
                            required
                          />
                          <label
                            className="form-check-label text-secondary"
                            htmlFor="iAgree"
                          >
                            I agree to the{" "}
                            <a
                              href="#!"
                              className="link-primary text-decoration-none"
                            >
                              terms and conditions
                            </a>
                          </label>
                        </div>
                      </div>
                      
                      <div className="col-12">
                        <div className="d-grid my-3">
                          {isLoading ? (
                            <button className="btn btn-dark btn-lg d-flex justify-content-center align-items-center" type="button" disabled>
                                <Loader height="30" width="30" />
                            </button>
                          ) : (
                            <button className="btn btn-dark btn-lg" type="submit" disabled={!(formik.isValid && formik.dirty)}>
                              Login
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="col-12">
                        <p className="m-0 text-secondary text-center">
                          Don't have an account yet?{" "}
                          <Link
                            to="/register"
                            className="link-primary text-decoration-none"
                          >
                            Sign up
                          </Link>
                        </p>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}