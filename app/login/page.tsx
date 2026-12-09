"use client";

import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
 
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const { state, dispatch } = useAuth();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!response.ok) {
        throw new Error(
          "El usuario o la contraseña que has introducido son incorrectos",
        );
      }
      const data = await response.json();
      dispatch({
  type: "LOGIN_SUCCESS",
  payload: {
    user: {
      id: data.id,
      email: data.email,
      username: data.username,
      firstName: data.firstName,
    },
    token: data.token,
  },
});
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Ha ocurrido un errordo",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main>
      <h1>Iniciar sesión</h1>
      {state.isAuthenticated && <p>Hola, {state.user?.firstName}</p>}
      <form onSubmit={handleSubmit}>
        campo de usuario:{" "}
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        campo de contraseña:{" "}
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Entrar</button>
        {isLoading && <p>Entrando...</p>}
        {error && <p>{error}</p>}
      </form>
    </main>
  );
}
