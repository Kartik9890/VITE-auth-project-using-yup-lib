// src/pages/Signup.jsx
import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { fakeAuth } from "../utils/auth";
import { useNavigate } from "react-router-dom";

const schema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password"), null], "Passwords must match")
    .required("Confirm your password"),
});

const Signup = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    fakeAuth.signup({ email: data.email, password: data.password });
    alert("Signup successful! You can now log in.");
    navigate("/");
  };

  return (
    <div style={{ maxWidth: "400px", margin: "2rem auto" }}>
      <h2>Signup</h2>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div>
          <label>Email</label>
          <input type="email" {...register("email")} />
          <p style={{ color: "red" }}>{errors.email?.message}</p>
        </div>

        <div>
          <label>Password</label>
          <input type="password" {...register("password")} />
          <p style={{ color: "red" }}>{errors.password?.message}</p>
        </div>

        <div>
          <label>Confirm Password</label>
          <input type="password" {...register("confirmPassword")} />
          <p style={{ color: "red" }}>{errors.confirmPassword?.message}</p>
        </div>

        <button type="submit" style={{ marginTop: "1rem" }}>
          Signup
        </button>
      </form>
    </div>
  );
};

export default Signup;
