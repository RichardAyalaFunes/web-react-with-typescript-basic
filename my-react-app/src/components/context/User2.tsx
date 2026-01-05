import { useContext } from "react"
import { UserContext } from "./UserContext"

export const User = () => {
    const userContext = useContext(UserContext)

    const handleLogin = () => {
        if (userContext) {
            userContext.setUser({
                name: 'Xavier',
                email: 'Xavier@example.com'
            })
        }
    }
    const handleLogout = () => {
        if (userContext) userContext.setUser(null);
    }

    return (
        <div>
            <button onClick={handleLogin}>Login</button>
            <button onClick={handleLogout}>Logout</button>
            <div>User name is {userContext?.user?.name || 'not logged in'}</div>
            <div>User email is {userContext?.user?.email || 'No email'}</div>
        </div>
    )
}