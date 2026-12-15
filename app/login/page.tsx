"use client";

import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const { dispatch } = useAuth();
  const router = useRouter();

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
          token: data.accessToken,
        },
      });
      router.push("/");
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Ha ocurrido un error",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="max-w-sm mx-auto mt-16 p-6 border border-gray-200 rounded-lg shadow-sm">
      <h1 className="text-2xl font-bold text-[#750527] mb-6">Iniciar sesión</h1>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <label className="flex flex-col gap-1">
          Usuario:{" "}
          <input
            className="border border-gray-300 rounded px-3 py-2"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </label>
        <label className="flex flex-col gap-1">
          Contraseña:{" "}
          <input
            className="border border-gray-300 rounded px-3 py-2"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        <button className="bg-[#750527] text-white rounded px-4 py-2" type="submit">
          Entrar
        </button>
        {isLoading && <p>Entrando...</p>}
        {error && <p className="text-red-700">{error}</p>}
      </form>
    </main>
  );
}
