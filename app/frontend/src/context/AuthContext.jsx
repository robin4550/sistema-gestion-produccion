import { createContext, useContext, useReducer } from "react";
import { login as loginApi } from "../services/api";

const AuthContext = createContext(null);

const inicial = {
  token: localStorage.getItem("token"),
  usuario: localStorage.getItem("usuario"),
  rol: localStorage.getItem("rol"),
};

// useReducer: centraliza las transiciones del estado de autenticación
function reducer(state, action) {
  switch (action.type) {
    case "LOGIN":
      return { token: action.token, usuario: action.usuario, rol: action.rol };
    case "LOGOUT":
      return { token: null, usuario: null, rol: null };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, inicial);

  const login = async (usuario, password) => {
    const { data } = await loginApi(usuario, password);
    localStorage.setItem("token", data.token);
    localStorage.setItem("usuario", data.usuario);
    localStorage.setItem("rol", data.rol);
    dispatch({ type: "LOGIN", ...data });
  };

  const logout = () => {
    localStorage.clear();
    dispatch({ type: "LOGOUT" });
  };

  // ¿el rol actual está entre los permitidos?
  const puede = (...roles) => roles.includes(state.rol);

  return (
    <AuthContext.Provider value={{ ...state, login, logout, puede }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook personalizado: useContext para consumir el contexto
export const useAuth = () => useContext(AuthContext);
