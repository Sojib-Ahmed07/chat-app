import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import AuthContext from "../../providers/AuthContext";
import { updateProfile } from "firebase/auth";
import axios from "axios";

const Register = () => {
  const { createUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch("password");

  const onSubmit = async (data) => {
    const { email, password, fullName, avatar } = data;
    setLoading(true);
    setApiError("");

    try {
      // 1. Create the user in Firebase
      const result = await createUser(email, password);
      const firebaseUser = result.user;

      // 2. Update the user's display name in Firebase
      await updateProfile(firebaseUser, {
        displayName: fullName,
      });

      // 3. Prepare Data for Node.js Backend (Multipart/form-data)
      const formData = new FormData();
      formData.append("uid", firebaseUser.uid);
      formData.append("username", fullName.toLowerCase().replace(/\s+/g, ""));
      formData.append("email", email);
      formData.append("avatar", avatar[0]); // register("avatar") gives a FileList

      // 4. Sync with MongoDB via our Express Server
      const response = await axios.post(
        "http://localhost:8000/api/v1/users/register",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      console.log("Backend Sync Success:", response.data);

      // 5. Redirect to home or chat dashboard
      navigate("/");
    } catch (error) {
      console.error("Registration Error:", error);
      setApiError(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong during registration",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-base-100 px-4 py-12">
      <div className="card w-full max-w-lg shadow-2xl bg-base-100 border border-base-200">
        <div className="card-body">
          <h2 className="text-3xl font-bold text-center mb-2">
            Create Account
          </h2>
          <p className="text-center text-base-content/60 mb-8">
            Join thousands of users on EchoChat
          </p>

          {apiError && (
            <div className="alert alert-error mb-4">
              <span>{apiError}</span>
            </div>
          )}

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {/* Avatar Upload */}
            <div className="form-control md:col-span-2">
              <label className="label">
                <span className="label-text font-semibold">
                  Profile Picture
                </span>
              </label>
              <input
                type="file"
                accept="image/*"
                {...register("avatar", {
                  required: "Profile picture is required",
                })}
                className="file-input file-input-bordered file-input-primary w-full"
              />
              {errors.avatar && (
                <span className="text-error text-xs mt-1">
                  {errors.avatar.message}
                </span>
              )}
            </div>

            {/* Full Name */}
            <div className="form-control md:col-span-2">
              <label className="label">
                <span className="label-text font-semibold">Full Name</span>
              </label>
              <input
                {...register("fullName", { required: "Name is required" })}
                className="input input-bordered focus:input-primary"
                placeholder="John Doe"
              />
              {errors.fullName && (
                <span className="text-error text-xs mt-1">
                  {errors.fullName.message}
                </span>
              )}
            </div>

            {/* Email */}
            <div className="form-control md:col-span-2">
              <label className="label">
                <span className="label-text font-semibold">Email</span>
              </label>
              <input
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /\S+@\S+\.\S+/,
                    message: "Invalid email format",
                  },
                })}
                className="input input-bordered focus:input-primary"
                placeholder="john@example.com"
              />
              {errors.email && (
                <span className="text-error text-xs mt-1">
                  {errors.email.message}
                </span>
              )}
            </div>

            {/* Password */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Password</span>
              </label>
              <input
                type="password"
                {...register("password", {
                  required: "Required",
                  minLength: { value: 8, message: "Min 8 characters" },
                })}
                className="input input-bordered focus:input-primary"
                placeholder="••••••••"
              />
              {errors.password && (
                <span className="text-error text-xs mt-1">
                  {errors.password.message}
                </span>
              )}
            </div>

            {/* Confirm Password */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Confirm</span>
              </label>
              <input
                type="password"
                {...register("confirmPassword", {
                  validate: (value) =>
                    value === password || "Passwords do not match",
                })}
                className="input input-bordered focus:input-primary"
                placeholder="••••••••"
              />
              {errors.confirmPassword && (
                <span className="text-error text-xs mt-1">
                  {errors.confirmPassword.message}
                </span>
              )}
            </div>

            <div className="md:col-span-2 mt-4">
              <button
                type="submit"
                className={`btn btn-primary w-full ${loading ? "loading" : ""}`}
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>
            </div>
          </form>

          <p className="text-center text-sm mt-6">
            Already have an account?{" "}
            <Link to="/login" className="link link-primary font-semibold">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
