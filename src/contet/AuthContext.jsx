import { useState } from 'react'
import { AuthContext } from './useAuth'

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)

    const login = (username, password) => {
        if (username === 'admin' && password === 'password123') {
            setUser({ username })
            return true
        }
        return false
    }

    const logout = () => setUser(null)

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}