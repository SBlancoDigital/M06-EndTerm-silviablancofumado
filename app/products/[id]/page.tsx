import { Product } from "../../types/product";
import ProductActions from "../../components/ProductActions";
import Image from "next/image";
import Link from "next/link";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const response = await fetch(`https://dummyjson.com/products/${id}`);
  if (!response.ok) throw new Error("No ha sido posible cargar el producto");
  const product: Product = await response.json();

  return (
    <main className="max-w-4xl mx-auto p-6">
      < Link href="/" className="text-[#750527] hover:underline mb-4 inline-block" >
        &larr; Volver a los productos
      </Link>
      <h1 className="text-2xl font-bold text-[#750527] mb-4">{product.title}</h1>
      <div className="flex flex-col md:flex-row gap-8">
        
      <Image  src={product.images[0]} alt={product.title} width={350} height={350} />
        <div className="space-y-2">
      <p>Categoría: {product.category}</p>
      <p className="text-2xl font-bold text-[#750527] mb-4">Precio: {product.price.toFixed(2)}€</p>
      <p>Valoración: {product.rating} / 5</p>
      <p>Stock: {product.stock}</p>
      <p>Descripción: {product.description}</p>
      </div>
      </div>
      <ProductActions product={product} />
    </main>
  );
}