import React, { useState } from "react";
import { z } from "zod";
import { useLoginMutation } from "../redux/api/user";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form"; // ✅ use react-hook-form, not custom unless you built one
import { zodResolver } from "@hookform/resolvers/zod";
import { setUserInfo } from "../redux/features/auth/authSlice";
import toast from "react-hot-toast";

const loginForm = [
  { name: "email", type: "text", placeholder: "Email", required: true },
  { name: "password", type: "password", placeholder: "Password", required: true },
];

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "Password is required"),
});

export default function Login() {
  const [signInUser, { isLoading, error }] = useLoginMutation();
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data) => {
    try {
      const res = await signInUser(data).unwrap(); // ✅ trigger RTK Query
      dispatch(setUserInfo(res)); // ✅ store user + token
      toast.success("Login Successful");
      reset();
      navigate("/");
    } catch (err) {
      toast.error(err?.data?.error || "Login failed");
    }
  };

  return (
    <div className="flex justify-center items-center gap-2 min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-md mx-auto p-6 space-y-4 w-full bg-white shadow-lg rounded-xl"
      >
        <h2 className="text-center text-2xl font-bold">Login</h2>

        {loginForm.map((item, index) => (
         <div key={index} className="flex flex-col gap-2">
  <label htmlFor={item.name} className="capitalize">{item.name}</label>

  <div className="relative">
    <input
      type={item.type === "password" && showPassword ? "text" : item.type}
      placeholder={item.placeholder}
      {...register(item.name)}
      className="border-2 border-gray-300 rounded-lg p-2 text-sm w-full pr-16"
    />

    {item.type === "password" && (
      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute right-2 top-1/2 -translate-y-1/2 text-xs bg-gray-200 px-2 py-1 rounded"
      >
        {showPassword ? "Hide" : "Show"}
      </button>
    )}
  </div>

  {errors[item.name] && (
    <p className="text-red-500">{errors[item.name].message}</p>
  )}
</div>

        ))}

        <button
          type="submit"
          disabled={isLoading}
          className="cursor-pointer w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
        >
          {isLoading ? "Logging in..." : "Login"}
        </button>

        <div className="flex items-center justify-center">
          <p className="text-sm text-gray-500">

            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-blue-500 hover:underline"
              
              >
              Signup
            </Link>
              </p>
        </div>
      </form>
    </div>
  );
}
