"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { state, dispatch } = useAuth();
  const router = useRouter();

  function handleLogout() {
    dispatch({ type: "LOGOUT" });
    router.push("/login");
  }

  return (
    <header className="flex items-center justify-between p-4 bg-[#750527] text-white">
      <Link className="text-xl font-bold" href="/">Market Lens by Silvia Blanco</Link>

      {state.isAuthenticated ? (
        <div className="flex items-center gap-4">
          <p>Hola, {state.user?.firstName}</p>
          <button onClick={handleLogout}>Cerrar sesión</button>
        </div>
      ) : (
        <Link href="/login">Iniciar sesión</Link>
      )}
    </header> 
  );
}