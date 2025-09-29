import { useEffect } from "react";
import { useStore } from "./store/config"
import { useNavigate } from "react-router";

const AuthValidator = () => {
    const { user } = useStore()
    const navigate = useNavigate()
    console.log(user);

    const accessToken = localStorage.getItem("vite_token")
    useEffect(() => {
        if (!user || !user._id) {
            if (!window.location.pathname.includes("auth")) {

                navigate("/auth/login")
            }
        } else {
            navigate("/user/dashboard")
        }

    }, [user, accessToken])

}

export default AuthValidator