import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import AuthContext from "../../providers/AuthContext";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [authError, setAuthError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setAuthError(""); // Reset error on new attempt
    try {
      await login(data.email, data.password);
      console.log("Login successful!");
      navigate("/"); // Redirect to home/dashboard
    } catch (error) {
      console.error("Firebase Login Error:", error.code);
      // Friendly error messages
      if (error.code === "auth/invalid-credential") {
        setAuthError("Invalid email or password. Please try again.");
      } else {
        setAuthError("An error occurred. Please try again later.");
      }
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-base-100 px-4">
      <div className="card w-full max-w-md shadow-2xl bg-base-100 border border-base-200">
        <div className="card-body">
          <h2 className="text-3xl font-bold text-center mb-2">Welcome Back</h2>
          <p className="text-center text-base-content/60 mb-6">
            Log in to your EchoChat account
          </p>

          {/* Global Auth Error Display */}
          {authError && (
            <div className="alert alert-error py-2 mb-4 text-sm rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-4 w-4" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Email</span>
              </label>
              <input
                type="email"
                placeholder="name@company.com"
                className={`input input-bordered focus:input-primary ${
                  errors.email ? "input-error" : ""
                }`}
                {...register("email", { required: "Email is required" })}
              />
              {errors.email && (
                <span className="text-error text-xs mt-1">
                  {errors.email.message}
                </span>
              )}
            </div>

            {/* Password Input */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Password</span>
                <a href="#" className="label-text-alt link link-primary">
                  Forgot?
                </a>
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className={`input input-bordered focus:input-primary ${
                  errors.password ? "input-error" : ""
                }`}
                {...register("password", { required: "Password is required" })}
              />
              {errors.password && (
                <span className="text-error text-xs mt-1">
                  {errors.password.message}
                </span>
              )}
            </div>

            <button type="submit" className="btn btn-primary w-full mt-4">
              Log In
            </button>
          </form>

          <div className="divider text-xs text-base-content/40 uppercase tracking-widest">
            or
          </div>

          <button className="btn btn-outline w-full gap-2">
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
            </svg>
            Google
          </button>

          <p className="text-center text-sm mt-6">
            New here?{" "}
            <Link to="/register" className="link link-primary font-semibold text-primary">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;