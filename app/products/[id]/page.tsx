import { Product } from "../../types/product";
import ProductActions from "../../components/ProductActions";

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
    <main>
      <h1>{product.title}</h1>
      <p>Categoría: {product.category}</p>
      <p>Precio: ${product.price.toFixed(2)}</p>
      <p>Valoración: {product.rating} / 5</p>
      <p>Stock: {product.stock}</p>
      <p>Descripción: {product.description}</p>
      <img src={product.images[0]} alt={product.title} />
        <ProductActions product={product} />
    </main>
  );
}