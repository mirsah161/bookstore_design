import React, { createContext, useState } from 'react'

export const searchKeyContext = createContext();

function Contextshare({ children }) {

    const [searchKey, setSearchKey] = useState("");
    const [userData, setUserData] = useState()

    return (
        <searchKeyContext.Provider value={{ searchKey, setSearchKey }}>
            {children}
        </searchKeyContext.Provider>
    )
}

export default Contextshare