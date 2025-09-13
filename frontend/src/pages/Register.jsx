import React, { useState } from 'react';
import { z } from 'zod';
import { useRegisterMutation } from '../redux/api/user';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import { setUserInfo } from '../redux/features/auth/authSlice'; // ✅ missing import

const formItem = [
  { name: "name", type: "text", placeholder: "Name", required: true },
  { name: "email", type: "text", placeholder: "Email", required: true },
  { name: "password", type: "password", placeholder: "Password", required: true },
  { name: "confirmPassword", type: "password", placeholder: "Confirm Password", required: true },
];

const signUpSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email(),
  password: z.string().min(1, "Password is required"),
  confirmPassword: z.string().min(1, "Confirm Password is required"),
  role: z.enum(['admin', 'user'], { required_error: "Role is required" }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [signUpUser, { isLoading }] = useRegisterMutation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "user", // default
    },
  });

  const onSubmit = async (data) => {
    try {
      const res = await signUpUser(data).unwrap();
      dispatch(setUserInfo(res)); // ✅ save user+token
      toast.success("Registration Successful");
      reset();
      navigate("/");
    } catch (err) {
      toast.error(err?.data?.error || "Registration failed");
    }
  };

  return (
    <div className="flex justify-center items-center gap-2 min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-md mx-auto p-6 space-y-4 w-full bg-white shadow-lg rounded-xl"
      >
        <h2 className="text-center text-2xl font-bold">Register</h2>

        {formItem.map((item, index) => (
          <div key={index} className="flex flex-col gap-2">
            <label htmlFor={item.name} className="capitalize">
              {item.name}
            </label>

            <div className="relative">
              <input
                type={
                  item.name === "password"
                    ? (showPassword ? "text" : "password")
                    : item.name === "confirmPassword"
                    ? (showConfirmPassword ? "text" : "password")
                    : item.type
                }
                placeholder={item.placeholder}
                {...register(item.name)}
                className="border-2 border-gray-300 rounded-lg p-2 text-sm w-full pr-16"
              />

              {item.name === "password" && (
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-xs bg-gray-200 px-2 py-1 rounded"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              )}

              {item.name === "confirmPassword" && (
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-xs bg-gray-200 px-2 py-1 rounded"
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              )}
            </div>

            {errors[item.name] && (
              <p className="text-red-500">{errors[item.name].message}</p>
            )}
          </div>
        ))}

        {/* Role Dropdown */}
        <div className="flex flex-col gap-2">
          <label htmlFor="role">Role</label>
          <select
            {...register("role")}
            className="border-2 border-gray-300 rounded-lg p-2 text-sm"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
          {errors.role && <p className="text-red-500">{errors.role.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 cursor-pointer"
        >
          {isLoading ? "Registering..." : "Register"}
        </button>

        <div className="flex items-center justify-center">
          <p className="text-sm text-gray-500">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-500 hover:underline cursor-pointer"
            >
              Login
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}
