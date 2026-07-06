import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";

function CreatePost() {

  const validationSchema = Yup.object().shape({
    title: Yup.string().required("Title is required"),
    post_text: Yup.string().required("Post text is required"),
    username: Yup.string()
      .min(3, "Username must be at least 3 characters")
      .max(15, "Username cannot exceed 15 characters")
      .required("Username is required"),
  });

  return (
    <div className="form-container">

      <Formik
        initialValues={{ title: "", post_text: "", username: "" }}

        onSubmit={(data, { resetForm }) => {
          axios
            .post("http://localhost:5000/api/post", data)
            .then((response) => {
              console.log("It worked");
              resetForm(); // clears form after submit
            })
            .catch((err) => {
              console.log(err);
            });
        }}

        validationSchema={validationSchema}
      >

        <Form className="form-card">

          <h2>Create Post</h2>

          <Field name="title" placeholder="Title" className="input" />
          <ErrorMessage name="title" component="span" className="error" />

          <Field name="post_text" placeholder="Post Text" className="input" />
          <ErrorMessage name="post_text" component="span" className="error" />

          <Field name="username" placeholder="Username" className="input" />
          <ErrorMessage name="username" component="span" className="error" />

          <button type="submit" className="btn">
            Submit
          </button>

        </Form>

      </Formik>
    </div>
  );
}

export default CreatePost;