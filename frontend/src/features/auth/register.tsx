import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import * as z from "zod"
import { registerUser } from "./api/api"
import { useState } from "react"
import toast from "react-hot-toast"
import { useNavigate } from "react-router"
const schema = z.object({
  name: z.string().min(2,"Name is Required"),
  email: z.string().min(1,"Email is Required").email(),
  password: z.string().min(1,"Password is Required"),

})

export default function Register() {
    const [loading,setloading] = useState(false)
    const navigate = useNavigate()
    const { register, handleSubmit,formState } = useForm({
        shouldUseNativeValidation: true,
        resolver:zodResolver(schema)
    })
    const onSubmit = async (data: any) => {
       try {
         setloading(true)
        let res = await registerUser(data)
        toast.success("Register Successfully")
        navigate("/auth/login")
        console.log(res);
     setloading(false)   
       } catch (error:any) {        
     setloading(false)   
             toast.error(error.message)

        
       }
    }


    return (
        <>
            <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
                <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                    <img
                        src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
                        alt="Your Company"
                        className="mx-auto h-10 w-auto"
                    />
                    <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">
                        Sign Up to your account
                    </h2>
                </div>
                <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div>
                            <label
                                htmlFor="email"
                                className="block text-sm/6 font-medium text-gray-100"
                            >
                                Name
                            </label>
                            <div className="mt-2">
                                <input
                                    {...register("name", {
                                        required: "Please enter your Name.",
                                    })} // custom message
                                    id="name"
                                    type="text"
                                    name="name"

                                    className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                                />
                                <p className="text-red-700">{formState.errors["name"]?.message}</p>
                            </div>
                        </div>
                        <div>
                              <div>
                            <label
                                htmlFor="email"
                                className="block text-sm/6 font-medium text-gray-100"
                            >
                                Email Address
                            </label>
                            <div className="mt-2">
                                <input
                                    {...register("email", {
                                        required: "Please enter your Email.",
                                    })} // custom message
                                    id="email"
                                    type="email"
                                    name="email"

                                    className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                                />
                                 <p className="text-red-700">{formState.errors["email"]?.message}</p>
                            </div>
                        </div>
                        <div></div>
                            <div className="flex items-center justify-between">
                                <label
                                    htmlFor="password"
                                    className="block text-sm/6 font-medium text-gray-100"
                                >
                                    Password
                                </label>
                                
                            </div>
                            <div className="mt-2">
                                <input
                                    id="password"
                                    type="password"
                                    
                                    {...register("password", {
                                        required: "Please enter your Password.",
                                    })} // custom message
                                    className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                                />
                                 <p className="text-red-700">{formState.errors["password"]?.message}</p>
                            </div>
                        </div>
                        <div>
                            <button
                                type="submit"
                                className="flex w-full mt-3 justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                            >
                                {loading?"Loading...":"Sign Up"}
                            </button>
                        </div>
                    </form>
                    <p className="mt-10 text-center text-sm/6 text-gray-400">
                        Already a member?
                        <a
                            href="/auth/login"
                            className="font-semibold text-indigo-400 hover:text-indigo-300"
                        >
                            Log In
                        </a>
                    </p>
                </div>
            </div>



        </>
    )
}