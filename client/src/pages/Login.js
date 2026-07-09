import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { authContext } from "../helper/authContext";
import axios from "axios";
import { useContext } from "react";

function Login() {
  const [serverError, setServerError] = useState("");
  const navigate = useNavigate();
  const { setAuth } = useContext(authContext)

  const validationSchema = Yup.object().shape({
    username: Yup.string().required("Username is required"),
    password: Yup.string().required("Password is required"),
  });

  return (
    <div className="auth-screen">
      <div className="container">
        <div className="card">
          <h1>Welcome Back</h1>
          <p>Please enter your details to sign in</p>

          <Formik
            initialValues={{ username: "", password: "" }}
            validationSchema={validationSchema}
            onSubmit={(data, { resetForm, setSubmitting }) => {
              setServerError("");

              axios
                .post("http://localhost:5000/auth/login", data)
                .then((response) => {
                  console.log("Logged in safely");
                  console.log(response.data);
                  sessionStorage.setItem("accessToken", response.data.data);
                  setAuth(true);
                  resetForm();
                  navigate("/");
                })
                .catch((err) => {
                  setServerError(
                    err.response?.data?.message || "Login failed"
                  );
                })
                .finally(() => {
                  setSubmitting(false);
                });
            }}
          >
            {({ isSubmitting }) => (
              <Form>
                <Field
                  name="username"
                  type="text"
                  placeholder="Username"
                  className="input"
                />
                <ErrorMessage
                  name="username"
                  component="span"
                  className="error"
                />

                <Field
                  name="password"
                  type="password"
                  placeholder="Password"
                  className="input"
                />
                <ErrorMessage
                  name="password"
                  component="span"
                  className="error"
                />

                {serverError && (
                  <p className="error" style={{ margin: 0, textAlign: "left" }}>
                    {serverError}
                  </p>
                )}

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Logging in..." : "Login"}
                </button>
              </Form>
            )}
          </Formik>

          <span>
            Don't have an account?{" "}
            <Link to="/registeration">Register</Link>
          </span>
        </div>
      </div>
    </div>
  );
}

export default Login;