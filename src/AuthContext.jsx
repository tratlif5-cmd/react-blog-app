import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = sessionStorage.getItem("blogUser");
    return saved ? { username: saved } : null;
  });

  function login(username, password) {
    if (!username.trim() || !password.trim()) return false;
    // This is a class demo, not a real password checking service.
    const newUser = { username: username.trim() };
    setUser(newUser);
    sessionStorage.setItem("blogUser", newUser.username);
    return true;
  }

  function logout() {
    setUser(null);
    sessionStorage.removeItem("blogUser");
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
