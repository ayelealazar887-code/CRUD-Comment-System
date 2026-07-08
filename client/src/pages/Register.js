import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { Link } from "react-router-dom";
import * as Yup from "yup";
import axios from "axios";

function Register() {
  const validationSchema = Yup.object().shape({
    username: Yup.string()
      .min(3, "Username must be at least 3 characters")
      .max(15, "Username cannot exceed 15 characters")
      .required("Username is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  return (
    <div className="auth-screen">
      <div className="container">
        <div className="card">
          <h1>Create Account</h1>
          <p>Join us today</p>

          <Formik
            initialValues={{ username: "", password: "" }}
            onSubmit={(data, { resetForm }) => {
              axios
                .post("http://localhost:5000/auth/register", data)
                .then((response) => {
                  console.log(response.message)
                  console.log(response.data)
                  resetForm()
                })
                .catch((err) => {
                  console.log(err);
                });
            }}
            validationSchema={validationSchema}
          >
            <Form>
              <Field 
                name="username" 
                type="text"
                placeholder="Username" 
                className="input"
              />
              <ErrorMessage name="username" component="span" />

              <Field 
                name="password" 
                type="password"
                placeholder="Password" 
                className="input"
              />
              <ErrorMessage name="password" component="span" />

              <button type="submit">
                Register
              </button>
            </Form>
          </Formik>

          <span>
            Already have an account? <Link to="/login">Login</Link>
          </span>
        </div>
      </div>
    </div>
  );
}

export default Register;