"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { Product } from "../types/product";

interface ProductActionsProps {
  product: Product;
}

export default function ProductActions({ product }: ProductActionsProps) {
  const { state } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete() {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `https://dummyjson.com/products/${product.id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${state.token}` },
        },
      );
      if (!response.ok) {
        throw new Error("No se ha podido eliminar el producto");
      }
      router.push("/");
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Ha ocurrido un error inesperado",
      );
    } finally {
      setIsLoading(false);
    }
  }

  if (!state.isAuthenticated) {
    return null;
  }

  return (
    <section>
      <button onClick={handleDelete} disabled={isLoading}>
        {isLoading ? "Eliminando..." : "Eliminar producto"}
      </button>
      {error && <p>{error}</p>}
    </section>
  );
}