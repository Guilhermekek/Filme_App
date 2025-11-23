import React, { createContext, ReactNode, useContext, useState } from "react";

// Define a forma do contexto de autenticação.
interface AuthContextValue {
  isLoggedIn: boolean;
  login: () => void;
  logout: () => void;
}

// Cria o contexto com valor padrão undefined.
const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// Provider que gerencia o estado de login e o expõe via contexto.
export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const login = () => setIsLoggedIn(true);
  const logout = () => setIsLoggedIn(false);

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook que retorna o estado de autenticação e funções.
export function useAuthState(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthState must be used within an AuthProvider");
  }
  return context;
}
