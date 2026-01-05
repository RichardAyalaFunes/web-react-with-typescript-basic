import { useState } from 'react'

type AuthUser = {
    name: string
    email: string
}

export const User = () => {
    const [user, setUser] = useState({} as AuthUser) // Initial version using empty object as initial value
    // const [user, setUser] = useState<AuthUser | null>(null) // Initial version using null as initial value

    const handleLogin = () => {
        setUser({
            name: "Richard",
            email: "richard@example.com"
        })
    }
    const handleLogout = () => { setUser({} as AuthUser) }
    // const handleLogout = () => { setUser(null) }

    return (
        <div>
            <button onClick={handleLogin}>Login</button>
            <button onClick={handleLogout}>Logout</button>

            <div>User name is {user.name || 'not logged in'}</div>
            <div>User email is {user.email || 'No email'}</div>
        </div>
    )
}  