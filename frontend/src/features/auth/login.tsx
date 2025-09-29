import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import QRCode from "qr-code-styling"
import * as z from "zod"
import { createMFAToken, loginUser } from "./api/api"
import { useEffect, useRef, useState } from "react"
import toast from "react-hot-toast"
import { useStore } from "../../store/config"
import { useNavigate } from "react-router"
import QRCodeStyling from "qr-code-styling"
const schema = z.object({
  email: z.string().min(1,"Email is Required").email(),
  password: z.string().min(1,"Password is Required"),

})

export default function Login() {
    const [loading,setloading] = useState(false)
    const {user,setUser} = useStore()
    const qrRef = useRef(null)
    const[img,setimg] = useState(null)
    const navigate = useNavigate()
    const { register, handleSubmit,formState } = useForm({
        shouldUseNativeValidation: true,
        resolver:zodResolver(schema)
    })
    console.log(user);
    
    const onSubmit = async (data: any) => {
       try {
         setloading(true)
        // let res = await loginUser(data)
        let res = await createMFAToken({email:data.email})

        setimg(res.data.secret)
        // console.log(res);
        
        // localStorage.setItem("vite_token",res?.data?.tokens?.access?.token)
        // setUser(res?.data?.user)
        // toast.success("Login Successfully")
        // navigate("/user/dashboard")
        console.log(res);
     setloading(false)   
       } catch (error:any) {        
     setloading(false)   
             toast.error(error.message)

        
       }
    }

    useEffect(()=>{
       let qr = new QRCodeStyling({
data:img
        })

        qr.append(qrRef.current)
    },[img])

    return (
        <>
            <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
                <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                    <img
                        src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
                        alt="Your Company"
                        className="mx-auto h-10 w-auto"
                    />
                    <div ref={qrRef} />
                    <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">
                        Sign in to your account
                    </h2>
                </div>
                <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                    <form onSubmit={handleSubmit(onSubmit)}>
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
                                <div className="text-sm">
                                    <a
                                        href="#"
                                        className="font-semibold text-indigo-400 hover:text-indigo-300"
                                    >
                                        Forgot password?
                                    </a>
                                    
                                </div>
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
                                className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                            >
                                {loading?"Loading...":"Sign in"}
                            </button>
                        </div>
                    </form>
                    <p className="mt-10 text-center text-sm/6 text-gray-400">
                        Not a member?
                        <a
                            href="/auth/register"
                            className="font-semibold text-indigo-400 hover:text-indigo-300"
                        >
                            Register
                        </a>
                    </p>
                </div>
            </div>



        </>
    )
}