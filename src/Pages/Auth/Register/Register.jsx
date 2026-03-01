import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router";
import axios from "axios";
import { useState } from "react";
import { Spinner } from "@heroui/react";
import { toast } from "react-toastify";
import { registerSchema } from "../../../lib/Schema/Register.schema";

export default function Register() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      age: "",
      phone: "",
    },
    mode: "onSubmit",
    resolver: zodResolver(registerSchema),
  });

  function handleRegister(data) {
    setIsLoading(true);
    axios
      .post("https://note-sigma-black.vercel.app/api/v1/users/signUp", data)
      .then((response) => {
        console.log(response);
        setError(null);
        setTimeout(() => {
          navigate("/login");
        }, 3000);
        toast.success(
          "Registration successful! Please log in to your account.",
          {
            position: "top-right",
            autoClose: 3000,
          },
        );
      })
      .catch((error) => {
        setError(error.response.data.msg);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }

  return (
    <div className="flex items-center justify-center px-12 mt-5">
      <form
        className="w-full max-w-3xl bg-[rgba(255,255,255,0.02)] border border-white/5 shadow-2xl p-8 rounded-xl text-slate-100"
        onSubmit={handleSubmit(handleRegister)}
      >
        <div className="mb-4">
          <h1 className="text-2xl font-semibold">Create Account</h1>
          <p className="text-sm text-slate-400 mt-1">
            Securely create your account to manage notes.
          </p>
        </div>
        {error && (
          <div className="mt-4 bg-red-100 border border-red-400 text-red-700 text-center px-4 py-4 rounded-lg">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <label className="sm:col-span-2 flex flex-col">
            <span className="text-md text-slate-200 mb-2">Name</span>
            <input
              type="text"
              placeholder="Enter your full name"
              {...register("name")}
              className="w-full bg-[rgba(255,255,255,0.03)] border border-white/5 text-white px-4 py-3 rounded-lg outline-none placeholder:text-slate-500 focus:ring-2 focus:ring-purple-400/20 transition"
            />
            {errors.name && (
              <p className="text-red-400 text-sm mt-1.5">
                {errors.name.message}
              </p>
            )}
          </label>

          <label className="sm:col-span-2 flex flex-col">
            <span className="text-md text-slate-200 mb-2">Email</span>
            <input
              type="email"
              placeholder="Enter your email address"
              {...register("email")}
              className="w-full bg-[rgba(255,255,255,0.03)] border border-white/5 text-white px-4 py-3 rounded-lg outline-none placeholder:text-slate-500 focus:ring-2 focus:ring-purple-400/20 transition"
            />
            {errors.email && (
              <p className="text-red-400 text-sm mt-1.5">
                {errors.email.message}
              </p>
            )}
          </label>

          <label className="sm:col-span-2 flex flex-col">
            <span className="text-md text-slate-200 mb-2">Password</span>
            <input
              type="password"
              placeholder="Enter a strong password"
              {...register("password")}
              className="w-full bg-[rgba(255,255,255,0.03)] border border-white/5 text-white px-4 py-3 rounded-lg outline-none placeholder:text-slate-500 focus:ring-2 focus:ring-purple-400/20 transition"
            />
            {errors.password && (
              <p className="text-red-400 text-sm mt-1.5">
                {errors.password.message}
              </p>
            )}
          </label>

          <label className="flex flex-col">
            <span className="text-md text-slate-200 mb-2">Age</span>
            <input
              type="number"
              placeholder="Enter your age"
              {...register("age")}
              className="w-full bg-[rgba(255,255,255,0.03)] border border-white/5 text-white px-4 py-3 rounded-lg outline-none placeholder:text-slate-500 focus:ring-2 focus:ring-purple-400/20 transition"
            />
            {errors.age && (
              <p className="text-red-400 text-sm mt-1.5">
                {errors.age.message}
              </p>
            )}
          </label>

          <label className="flex flex-col">
            <span className="text-md text-slate-200 mb-2">Phone</span>
            <input
              type="tel"
              placeholder="Enter your phone number"
              {...register("phone")}
              className="w-full bg-[rgba(255,255,255,0.03)] border border-white/5 text-white px-4 py-3 rounded-lg outline-none placeholder:text-slate-500 focus:ring-2 focus:ring-purple-400/20 transition"
            />
            {errors.phone && (
              <p className="text-red-400 text-sm mt-1.5">
                {errors.phone.message}
              </p>
            )}
          </label>
        </div>

        <div className="mt-6 w-full">
          <button
            className="w-full px-5 py-3 rounded-lg flex items-center justify-center gap-2 font-semibold bg-linear-to-r from-purple-600 to-purple-700 text-white shadow-lg hover:opacity-95 cursor-pointer transition"
            type="submit"
          >
            {isLoading ? <Spinner color="white" size="sm" /> : ""} Create
            Account
          </button>
        </div>
        <div>
          <p className="text-sm text-slate-400 mt-4 text-center">
            Already have an account?{" "}
            <Link to="/login" className="text-purple-400 hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}
