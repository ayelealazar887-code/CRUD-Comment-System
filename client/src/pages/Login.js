import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { Link } from "react-router-dom";
import * as Yup from "yup";
import axios from "axios";

function Login() {
  const validationSchema = Yup.object().shape({
    username: Yup.string().required("Username is required"),
    password: Yup.string().required("Password is required"),
  });

  return (
    <div className="form-container">
      <div className="form-card">
        <h2>Welcome Back</h2>

        <Formik
          initialValues={{ username: "", password: "" }}
          onSubmit={(data, { resetForm }) => {
            axios
              .post("http://localhost:5000/auth/login", data)
              .then((response) => {
                console.log("Logged in safely");
                resetForm();
              })
              .catch((err) => {
                console.log(err.response.data);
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
            <ErrorMessage name="username" component="span" className="error" />

            <Field
              name="password"
              type="password"
              placeholder="Password"
              className="input"
            />
            <ErrorMessage name="password" component="span" className="error" />

            <button type="submit" className="btn">
              Login
            </button>
          </Form>
        </Formik>

        <span>
          Don't have an account? <Link to="/registeration">Register</Link>
        </span>
      </div>
    </div>
  );
}

export default Login;
