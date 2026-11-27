import { createContext, useContext, useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_URL;

// contexto
const AuthContext = createContext();

// Provider que envuelve toda la aplicación
export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [usuario, setUsuario] = useState(
    JSON.parse(localStorage.getItem("usuario")),
  );

  // Función de iniciar sesión
  const login = async (email, password) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    if (!response.ok) {
      throw new Error("Credenciales incorrectas");
    }
    const data = await response.json();
    setToken(data.token);
    setUsuario(data);
    localStorage.setItem("token", data.token);
    localStorage.setItem("usuario", JSON.stringify(data));
  };

  // Función de cerrar sesión
  const logout = () => {
    setToken(null);
    setUsuario(null);
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
  };

  // Comprobar si está autenticado
  const usuarioValido = !!usuario;

  //Proveer los datos a toda la aplicación
  return (
    <AuthContext.Provider
      value={{ token, usuario, login, logout, usuarioValido }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
