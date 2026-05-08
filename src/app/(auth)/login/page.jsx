'use client'


import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaEye } from "react-icons/fa";


const LoginPage = () => {

      const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()

    const handleLoginFunc = async(data)=>{

      const {email,password} = await data;

      const{data:res,error} = await authClient.signIn.email({
        email: email, // required
      password: password, // required
      callbackURL: "/",
      });

      if(error){
        alert(error.message);
      }

      if(res){
        alert('successfully login');
      }
        console.log(data);
        

    }


     const [isPasswordPending,setIsPasswordPeding] = useState(false);


  return (
    <div className="container mx-auto min-h-[80vh] flex items-center justify-center bg-slate-100">
      <div className="p-8  rounded-xl bg-white">
        <h2 className={` font-bold text-center text-3xl`}>
          Login Your Account
        </h2>

        <form onSubmit={handleSubmit(handleLoginFunc)}>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Email</legend>
            <input type="email" className="input" {...register("email",{required:"Email field is required"})} placeholder="Enter Email" />
            {errors.email && <span className="text-red-700">{errors.email.message}</span>}
          </fieldset>

            <fieldset className="fieldset relative">
            <legend className="fieldset-legend">Password</legend>
            <input type={isPasswordPending?"text":"password"} className="input" {...register("password")} placeholder="Enter password" />
             <span className="absolute  right-2 top-4" onClick={()=>setIsPasswordPeding(!isPasswordPending)}>
              <FaEye />
             </span>
          </fieldset>

          <button className="btn btn-info w-full mt-3">Login</button>
        </form>

        <p className="">Your don`t have any account <Link href={`/registration`}>Registration</Link></p>
      </div>
    </div>
  );
};

export default LoginPage;
