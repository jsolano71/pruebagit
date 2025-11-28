import React, { createContext, useState } from "react";

export const AuthContext = createContext({
  user: "",
  login: (u: string) => {},
});

export default function AuthProvider({ children }: any) {
  const [user, setUser] = useState("");

  const login = (u: string) => setUser(u);

  return (
    <AuthContext.Provider value={{ user, login }}>
      {children}
    </AuthContext.Provider>
  );
}
