import { createContext, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {

  // on page refresh try to restore user from localStorage
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));  // persist user
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");    // clear user
    localStorage.removeItem("token");   // clear JWT token
    localStorage.removeItem("user_id"); // clear user_id
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}