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
  const [title, setTitle] = useState<string>(product.title);
  const [price, setPrice] = useState<number>(product.price);
  const [description, setDescription] = useState<string>(product.description);
  const [success, setSuccess] = useState<string | null>(null);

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
        caught instanceof Error
          ? caught.message
          : "Ha ocurrido un error inesperado",
      );
    } finally {
      setIsLoading(false);
    }
  }

  async function handleEdit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const response = await fetch(
        `https://dummyjson.com/products/${product.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${state.token}`,
          },
          body: JSON.stringify({ title, price, description }),
        },
      );
      if (!response.ok) {
        throw new Error("Error: No se ha podido actualizar el producto");
      }
      const updated = await response.json();
      setSuccess(`Producto actualizado: ${updated.title} — ${updated.price} €`);
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Ha ocurrido un error que no esperábamos",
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
      <form onSubmit={handleEdit}>
        <h2>Editar producto</h2>
        Titulo:{" "}
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        Precio:{" "}
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
        />
        Descripción:{" "}
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit" disabled={isLoading}>
          Guardar cambios
        </button>
      </form>
      {success && <p>{success}</p>}

      <button onClick={handleDelete} disabled={isLoading}>
        {isLoading ? "Eliminando..." : "Eliminar producto"}
      </button>
      {error && <p>{error}</p>}
    </section>
  );
}
