/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { IUserSession } from "@/interfaces/usersession.interface";
import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";

// Esto sera la interfaz que define los valores.

interface AuthContextProps {
  dataUser: IUserSession | null; // Sera la información del usuario que expongo. (ESTADO)
  setDataUser: (dataUser: IUserSession | null) => void; // SETTER para cambiar el estado.
  logout: () => void;
}

// ESTO SI ES LA CREACIÓN DEL CONTEXT
//! Y DEFINICIÓN DE SUS VALORES INICIALES

const AuthContext = createContext<AuthContextProps>({
  dataUser: null,
  setDataUser: () => {},
  logout: () => {},
});

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [dataUser, setDataUser] = useState<IUserSession | null>(null);

  // Logica separada en 2 useEffect, uno para capturar localStorage y otro para almacenar la sesión
  useEffect(() => {
    if (dataUser) {
      localStorage.setItem("userSession", JSON.stringify(dataUser));
    }
  }, [dataUser]);

  useEffect(() => {
    if (typeof window !== "undefined" && window.localStorage) {
      const userdata = localStorage.getItem("userSession");
      if (userdata) {
        setDataUser(JSON.parse(userdata));
      }
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("userSession");
    window.location.reload();
  };

  return (
    <AuthContext.Provider value={{ dataUser, setDataUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
