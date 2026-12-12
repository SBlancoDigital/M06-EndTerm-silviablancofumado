"use client";

import { Product } from "../types/product";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface ProductListClientProps {
  initialProducts: Product[];
}

export default function ProductListClient({
  initialProducts,
}: ProductListClientProps) {
  // creo un estado products, con su funcion para cambiarlo setProducts
  // del tipo Product[] que empieza valiendo initialProducts
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [category, setCategory] = useState<string>("");
  const [minPrice, setMinPrice] = useState<number | null>(null);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [search, setSearch] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProducts() {
      setIsLoading(true);
      setError(null);
      try {
        const url =
          search === ""
            ? "https://dummyjson.com/products?limit=30"
            : `https://dummyjson.com/products/search?q=${search}`;
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error("La API no respondió correctamente");
        }
        const data = await response.json();
        setProducts(data.products);
      } catch (caught) {
        setError(
          caught instanceof Error
            ? caught.message
            : "No se han podido cargar los productos. Inténtalo de nuevo más tarde.",
        );
      } finally {
        setIsLoading(false);
      }
    }
    void loadProducts();
  }, [search]);

  const filteredProducts = useMemo(() => {
    const text = search.toLowerCase().trim();
    return products.filter(
      (product) =>
        product.title.toLowerCase().includes(text) &&
        (category === "" || product.category === category) &&
        (minPrice === null || product.price >= minPrice) &&
        (maxPrice === null || product.price <= maxPrice),
    );
  }, [search, products, category, minPrice, maxPrice]);

  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category))].sort(),
    [products],
  );

  const priceError =
    minPrice !== null && maxPrice !== null && minPrice > maxPrice;

  const emptyProducts = filteredProducts.length === 0 && !error && !isLoading;

  return (
    <section>
      <div className="bg-rose-100  rounded-lg p-4 mb-8">
        <input
          className="border border-gray-300 rounded px-3 py-2 w-full mb-4 bg-white"
          type="text"
          placeholder="Buscar producto..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="flex flex-wrap items-center justify-between gap-4">
          <ul className="flex flex-wrap gap-2">
            <li>
              <button
                className={
                  category === ""
                    ? "rounded-full px-3 py-1 bg-[#750527] text-white"
                    : "rounded-full px-3 py-1 bg-gray-100"
                }
                onClick={() => setCategory("")}
              >
                Todas las categorías
              </button>
            </li>

            {categories.map((cat) => (
              <li key={cat}>
                <button
                  className={
                    category === cat
                      ? "rounded-full px-3 py-1 bg-[#750527] text-white"
                      : "rounded-full px-3 py-1 bg-gray-100"
                  }
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
          <div className="flex gap-2" >
            <input
              className="border border-gray-300 rounded px-3 py-2 bg-white"
              type="number"
              placeholder="Precio mínimo"
              value={minPrice ?? ""}
              onChange={(e) =>
                setMinPrice(
                  e.target.value === "" ? null : Number(e.target.value),
                )
              }
            />

            <input
              className="border border-gray-300 rounded px-3 py-2 bg-white"
              type="number"
              placeholder="Precio máximo"
              value={maxPrice ?? ""}
              onChange={(e) =>
                setMaxPrice(
                  e.target.value === "" ? null : Number(e.target.value),
                )
              }
            />
          </div>
        </div>
      </div>
      {priceError && (
        <p className="text-red-700">
          Revisa los importes. El precio mínimo no puede ser mayor que el precio
          máximo.
        </p>
      )}

      {emptyProducts && (
        <p>
          No se han encontrado productos que coincidan con los criterios de
          búsqueda
        </p>
      )}

      {isLoading && <p>Los productos se están cargando...</p>}
      {error && <p>{error}</p>}

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <li className="border border-gray-200 rounded-lg p-4 shadow-sm" key={product.id}>
             <Image className="mx-auto mb-4"
              src={product.thumbnail}
              alt={product.title}
              width={200}
              height={200}
            />
            <h2 className="text-lg font-semibold mb-2">
              <Link className="hover:underline" href={`/products/${product.id}`}>{product.title}</Link>
            </h2>
            <p className="text-sm text-gray-600 mb-3">{product.description}</p>
            <p className="font-bold text-[#750527] ">Precio: {product.price.toFixed(2)}€</p>
            <p className="text-sm">Rating: {product.rating}</p>
           
          </li>
        ))}
      </ul>
    </section>
  );
}
