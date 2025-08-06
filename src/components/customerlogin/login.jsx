import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../supabaseClient";
import { toast } from "react-hot-toast";

const LoginForm = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async ({ email, password }) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error("Login error:", error.message);
      toast.error("Login failed", error.message);
      return;
    } else {
      toast.success("Successfully Logged In");
      navigate("/home");
      console.log("Login success:", data);
    }
  };

  return (
    <div className="lezada-form login-form">
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="section-title section-title--login text-center mb-50">
          <h2 className="mb-20">Login</h2>
          <p>Great to have you back!</p>
        </div>

        <div className="mb-60">
          <input
            type="email"
            placeholder="Email address"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Enter a valid email address",
              },
            })}
          />
          {errors.email && (
            <p className="form-error text-red-500 text-sm mt-1">
              {errors.email.message && `*${errors.email.message}`}
            </p>
          )}
        </div>

        <div className="mb-60">
          <input
            type="password"
            placeholder="Password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            })}
          />
          {errors.password && (
            <p className="form-error text-red-500 text-sm mt-1">
              {errors.password.message && `*${errors.password.message}`}
            </p>
          )}
        </div>

        <div className="text-center mb-30">
          <button type="submit" className="lezada-button lezada-button--medium">
            Login
          </button>
        </div>

        <div>
          <div className="input-checkbox">
            <input type="checkbox" id="remember" />
            <label htmlFor="remember" className="remember-text">
              Remember me
            </label>
          </div>
          <div className="mt-30">
            Don’t have an account? <Link to="/register">Register</Link>
          </div>
          <a href="#" className="reset-pass-link">
            Lost your password?
          </a>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;
