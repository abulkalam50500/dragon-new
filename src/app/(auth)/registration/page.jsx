"use client";

import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useForm } from "react-hook-form";

const RegistrationPage = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const handleRegisterFunc = async (data) => {
    const { name, email, password } =await data;

    
    
    const { data:res, error } = await authClient.signUp.email({
      name: name, // required
      email: email, // required
      password: password, // required
      callbackURL: "/",
    });

    if(error){
      alert(error.message);
    }

    if(res){
      alert('successfully user created');
    }

    
    
  };

  return (
    <div className="container mx-auto min-h-[80vh] flex items-center justify-center  bg-slate-100">
      <div className="p-8  rounded-xl bg-white mt-4">
        <h2 className={` font-bold text-center text-3xl`}>
          Register Your Account
        </h2>

        <form onSubmit={handleSubmit(handleRegisterFunc)}>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Name</legend>
            <input
              type="text"
              className="input"
              {...register("name", { required: "Name field is required" })}
              placeholder="Enter Email"
            />
            {errors.name && (
              <span className="text-red-700">{errors.name.message}</span>
            )}
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Email</legend>
            <input
              type="email"
              className="input"
              {...register("email", { required: "Email field is required" })}
              placeholder="Enter Email"
            />
            {errors.email && (
              <span className="text-red-700">{errors.email.message}</span>
            )}
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Password</legend>
            <input
              type="password"
              className="input"
              {...register("password")}
              placeholder="Enter password"
            />
          </fieldset>

          <button className="btn btn-info w-full mt-3">Register</button>
        </form>

        <p className="">
          Already Your Have Account? <Link href={`/login`}>Login</Link>
        </p>
      </div>
    </div>
  );
};

export default RegistrationPage;
