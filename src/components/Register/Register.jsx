import React, { useState } from 'react';
import Logo from '../Logo/Logo';
import { useFormik } from 'formik';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import * as Yup from 'yup';
import Loader from "../Loader/Loader"; 

export default function Register() {
  let navigate = useNavigate();
  
  const [isLoading, setIsLoading] = useState(false);

  let validationSchema = Yup.object({
    name: Yup.string().required('name is required').min(3, 'min length is 3').max(10, 'max length is 10'),
    email: Yup.string().required('email is required').email('enter valid email'),
    phone: Yup.string().required('phone is required').matches(/^01[1250][0-9]{8}$/ , 'phone is not valid'),
    password: Yup.string().required('password is required').matches(/^[A-Z][a-z0-9]{6,8}$/ , 'password is not valid'),
    rePassword: Yup.string().required('confirm password is required').oneOf([Yup.ref('password')]),
  })

  async function handleregister(formdata){
    setIsLoading(true); 
    try {
        let response = await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signup' , formdata);
        if(response.data.message === 'success'){
            setIsLoading(false); 
            navigate('/login');  
        }
    } catch (error) {
        console.log(error); 
        setIsLoading(false); 
    }
  }

  let formik = useFormik({
    initialValues:{
      name:'',
      email:'',
      password:'',
      rePassword:'',
      phone:''
    },
    validationSchema: validationSchema,
    onSubmit: handleregister
  })

  return (
    <>
      <section className="bg-light py-3 py-md-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5 col-xxl-4">
              <div className="card border border-light-subtle rounded-3 shadow-sm">
                <div className="card-body p-3 p-md-4 p-xl-5">
                  
                  <div className="text-center mb-3 d-flex justify-content-center">
                    <Link to="/"> 
                      <Logo/>
                    </Link>
                  </div>
                  
                  <h2 className="fs-6 fw-normal text-center text-secondary mb-4">Enter your details to register</h2>

                  <form onSubmit={formik.handleSubmit}>
                    <div className="row gy-2 overflow-hidden">
                      
                      <div className="col-12">
                        <div className="form-floating mb-3">
                          <input type="text" className={`form-control ${formik.touched.name && formik.errors.name ? 'is-invalid' : ''}`} name="name" value={formik.values.name} id="Name" placeholder="Name" onChange={formik.handleChange} onBlur={formik.handleBlur}  required/>
                          <label htmlFor="Name" className="form-label">Name</label>
                          {formik.touched.name && formik.errors.name ? <div className="text-danger">{formik.errors.name}</div> : null}
                        </div>
                      </div>

                      <div className="col-12">
                        <div className="form-floating mb-3">
                          <input type="email" className={`form-control ${formik.touched.email && formik.errors.email ? 'is-invalid' : ''}`} name="email" value={formik.values.email} id="email" placeholder="name@example.com" onChange={formik.handleChange} onBlur={formik.handleBlur}  required/>
                          <label htmlFor="email" className="form-label">Email</label>
                          {formik.touched.email && formik.errors.email ? <div className="text-danger">{formik.errors.email}</div> : null}
                        </div>
                      </div>

                      <div className="col-12">
                        <div className="form-floating mb-3">
                          <input type="password" className={`form-control ${formik.touched.password && formik.errors.password ? 'is-invalid' : ''}`} name="password" value={formik.values.password} id="password" placeholder="Password" onChange={formik.handleChange} onBlur={formik.handleBlur}  required/>
                          <label htmlFor="password" className="form-label">Password</label>
                          {formik.touched.password && formik.errors.password ? <div className="text-danger">{formik.errors.password}</div> : null}
                        </div>
                      </div>

                      <div className="col-12">
                        <div className="form-floating mb-3">
                          <input type="password" className={`form-control ${formik.touched.rePassword && formik.errors.rePassword ? 'is-invalid' : ''}`} name="rePassword" id="repassword" value={formik.values.rePassword} placeholder="rePassword" onChange={formik.handleChange} onBlur={formik.handleBlur}  required/>
                          <label htmlFor="repassword" className="form-label">rePassword</label>
                          {formik.touched.rePassword && formik.errors.rePassword ? <div className="text-danger">{formik.errors.rePassword}</div> : null}
                        </div>
                      </div>

                      <div className="col-12">
                        <div className="form-floating mb-3">
                          <input type="tel" className={`form-control ${formik.touched.phone && formik.errors.phone ? 'is-invalid' : ''}`} name="phone" value={formik.values.phone} id="phone" placeholder="Phone" onChange={formik.handleChange} onBlur={formik.handleBlur}  required/>
                          <label htmlFor="phone" className="form-label">Phone</label>
                          {formik.touched.phone && formik.errors.phone ? <div className="text-danger">{formik.errors.phone}</div> : null}
                        </div>
                      </div>

                      <div className="col-12">
                        <div className="form-check">
                          <input className="form-check-input" type="checkbox" value="" name="iAgree" id="iAgree" required/>
                          <label className="form-check-label text-secondary" htmlFor="iAgree">
                            I agree to the <a href="#!" className="link-primary text-decoration-none">terms and conditions</a>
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
                                Register Now
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="col-12">
                        <p className="m-0 text-secondary text-center">Already have an account? <Link to="/login" className="link-primary text-decoration-none">Sign in</Link></p>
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
  )
}