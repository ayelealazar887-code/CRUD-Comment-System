import React from 'react';
import { Formik, Form, Field } from 'formik';


function CreatePost() {
  return (
    <div className="form-container">
      <Formik
        initialValues={{ title: '', post_text: '', username: '' }}
        onSubmit={(values) => {
          console.log(values);
        }}
      >
        <Form className="form-card">

          <h2>Create Post</h2>

          <Field name="title" placeholder="Title" className="input" />
          <Field name="post_text" placeholder="Post Text" className="input" />
          <Field name="username" placeholder="Username" className="input" />

          <button type="submit" className="btn">Submit</button>

        </Form>
      </Formik>
    </div>
  );
}

export default CreatePost;