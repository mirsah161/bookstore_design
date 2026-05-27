import React, { createContext, useEffect, useState } from 'react'

export const userAuthContext = createContext();

function AuthContext({ children }) {

    const [role, setRole] = useState("");
    const [isAuthorised, setIsAuthorised] = useState(false)

    useEffect(() => {
        if(sessionStorage.getItem('user') && sessionStorage.getItem('token')) {
            const user = JSON.parse(sessionStorage.getItem('user'))
            setRole(user.role);
            setIsAuthorised(true)
        }
    },[isAuthorised])
    return (
        <userAuthContext.Provider value={{ role, isAuthorised,    setIsAuthorised }}>
            {children}
        </userAuthContext.Provider>
    )
}

export default AuthContext