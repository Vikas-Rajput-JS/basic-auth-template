import { useEffect } from "react"
import { useStore } from "../../store/config"
import { getUserProfile } from "../auth/api/api"

const Dashboard = () => {
    const { user, logout } = useStore()
    const getUser = async () => {
        let res = await getUserProfile()
        console.log(res);

    }
    useEffect(() => {
        getUser()
    }, [])
    return (
        <>
            <h1>Hey {user?.name}, Welcome!</h1>
            Dashboard
            <button onClick={() => logout()}>Logout</button>
        </>
    )
}

export default Dashboard