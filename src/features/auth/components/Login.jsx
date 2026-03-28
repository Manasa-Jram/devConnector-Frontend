import React, { useState } from "react";
import { loginUser } from "../services/auth.service";

// whenever we want to initialize the state we will declare the details to initialize the state outside.
const formState = {
  email: "",
  password: "",
};

const Login = () => {
  const [errors, setErrors] = useState([]);
  const [form, setform] = useState(formState);
  const onChange = (e) => {
    const { name, value } = e.target; // destructuring.
    setform({ ...form, [name]: value });
  };
  const onSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    const res = loginUser(form);
    //can we predict that rest call is successful or not ?===> no we cant predict that because it is asynchoronous in nature
    res //then metod:sucess part
      .then((result) => {
        console.log(result);
      })
      .catch((error) => {
        //catch:error part
        console.log("Inside the catch");
        console.log(error.response.data.errors);

        // extract message and path and form the error array and assign it to the error state.
        // temp array then array content -==> copy to set error. ==> performance
        // direct. ==> changes must be applied to the errors state.

        error.response.data.errors.forEach((err) => {
          console.log({ msg: err.msg, field: err.path });
          setErrors((prev) => [...prev, { msg: err.msg, field: err.path }]);
          // prev: arg which will hold the previous value of the state.
          // ...prev: ur previous error array content / state content
          // {msg, field} : new error object which we are getting from the backend for each error.
        });
      });
  };
  // name
  const { email, password } = form;
  return (
    <section class="container">
      <div class="alert alert-danger">Invalid credentials</div>
      <h1 class="large text-primary">Sign In</h1>
      <p class="lead">
        <i class="fas fa-user"></i> Sign into Your Account
      </p>
      <form class="form" onSubmit={onSubmit}>
        <div class="form-group">
          <input
            type="email"
            placeholder="Email Address"
            name="email"
            onChange={onChange}
            required
          />
          <div>{errors.find((err) => err.field === "name")?.msg}</div>
        </div>
        <div class="form-group">
          <input
            type="password"
            placeholder="Password"
            name="password"
            onChange={onChange}
          />
          <div>{errors.find((err) => err.field === "name")?.msg}</div>
        </div>
        <input type="submit" class="btn btn-primary" value="Login" />
      </form>
      <p class="my-1">
        Don't have an account? <a href="register.html">Sign Up</a>
      </p>
    </section>
  );
};

export default Login;
