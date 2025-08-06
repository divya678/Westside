import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useTransition } from "react";
import { supabase } from '../../supabaseClient';
import { toast } from "react-hot-toast";

const RegisterComponent = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [isPending, startTransition] = useTransition();
  const navigate = useNavigate();

  const onSubmit = async ({email, password}) => {
    startTransition(async () => {
      console.log(email, password, "emails")
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        console.error("Sign-up error:", error.message);
        toast.success("Sign-up error:", error.message)
        return;
      }
      else
      toast.success("Successfully Registered");
      navigate("/login");
      console.log("Sign-up success:", data);
    });
  };

  return (
    <div className="lezada-form login-form">
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="section-title section-title--login text-center mb-50">
          <h2 className="mb-20">Register</h2>
          <p>If you don’t have an account, register now!</p>
        </div>

        <div className="mb-30">
          <label htmlFor="regEmail">
            Email Address <span className="required">*</span>
          </label>
          <input
            id="regEmail"
            type="email"
            placeholder="example@email.com"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Enter a valid email address",
              },
            })}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        <div className="mb-50">
          <label htmlFor="regPassword">
            Password <span className="required">*</span>
          </label>
          <input
            id="regPassword"
            type="password"
            placeholder="••••••••"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            })}
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        <div className="text-center">
          <button
            type="submit"
            disabled={isPending}
            className="lezada-button lezada-button--medium"
          >
            {isPending ? "Registering..." : "Register"}
          </button>
        </div>

        <div className="mt-30 text-center">
          Already have an account? <Link to="/login">Login</Link>
        </div>
      </form>
    </div>
  );
};

export default RegisterComponent;
