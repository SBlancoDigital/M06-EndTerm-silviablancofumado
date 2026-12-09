"use client";

import { AuthState, AuthAction } from "../types/auth";
import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from "react";

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  token: null,
};

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "LOGIN_SUCCESS":
      return {
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
      };

    case "LOGOUT":
      return initialState;

    default:
      return state;
  }
}



interface AuthContextValue {
  state: AuthState;
  dispatch: Dispatch<AuthAction>;
}


const AuthContext = createContext<AuthContextValue | null>(null);

// 5. El Provider: envuelve la app y le da el estado
export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer,initialState);

  return <AuthContext value={{ state, dispatch }}>{children}</AuthContext>;
}


export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (context === null) {
    throw new Error("No puedo leer la sesión porque este componente no está dentro del AuthProvider");
  }

  return context;
}