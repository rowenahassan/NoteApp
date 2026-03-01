import React, { createContext, useState } from 'react'

export const AuthContext = createContext()

export default function AuthContextProvider({ children }) {
    const [token, setToken] = useState(()=> localStorage.getItem("token") || null);

        function saveToken(token) {
            setToken(token);
        }
  return (
    <AuthContext.Provider value={{token, saveToken}}>
      {children}
    </AuthContext.Provider>
  )
}
