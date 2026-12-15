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

  async function handleEdit(e: React.SubmitEvent<HTMLFormElement>) {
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
      setSuccess(
        `${updated.title} — ${updated.price} € — ${updated.description}`,
      );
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
    <section className="mt-10 border-t border-gray-200 pt-6">
      <form className="flex flex-col gap-4 max-w-md" onSubmit={handleEdit}>
        <h2 className="text-xl font-bold mb-4">Editar producto</h2>
        <label className="flex flex-col gap-1">
          Título:{" "}
          <input
            className="border border-gray-300 rounded px-3 py-2"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
        <label className="flex flex-col gap-1">
          Precio:{" "}
          <input
            className="border border-gray-300 rounded px-3 py-2"
            type="number"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
          />
        </label>

        <label className="flex flex-col gap-1">
          Descripción:{" "}
          <input
            className="border border-gray-300 rounded px-3 py-2"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>

        <button
          className="bg-[#750527] text-white rounded px-4 py-2"
          type="submit"
          disabled={isLoading}
        >
          Guardar cambios
        </button>
      </form>
      {success && (
        <p>
          <strong>Producto actualizado:</strong> {success}
        </p>
      )}

      <button
        className="border border-red-700 text-red-700 rounded px-4 py-2 mt-4"
        onClick={handleDelete}
        disabled={isLoading}
      >
        {isLoading ? "Eliminando..." : "Eliminar producto"}
      </button>
      {error && <p className="text-red-700">{error}</p>}
    </section>
  );
}
