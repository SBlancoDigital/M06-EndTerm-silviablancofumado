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
    <header>
      <Link href="/">Market Lens by Silvia Blanco</Link>

      {state.isAuthenticated ? (
        <>
          <p>Hola, {state.user?.firstName}</p>
          <button onClick={handleLogout}>Cerrar sesión</button>
        </>
      ) : (
        <Link href="/login">Iniciar sesión</Link>
      )}
    </header> 
  );
}