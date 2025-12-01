import Card from "@/components/Card";
import { getAllProducts } from "@/services/products.services";

export default async function Home() {
  const allProducts = await getAllProducts();

  return (
    <div className="">
      <main className="">
        <h1>Hola, aqui empieza nuestra travesia construyendo un E-Commerce</h1>
        <p>Soy Iván Reyes de Colombia y me gusta el Front-end</p>
        <h3>Productos</h3>
        <section className="flex flex-wrap w-screen">
          {allProducts.map((product) => {
            return <Card key={product.id} product={product} />;
          })}
        </section>
      </main>
    </div>
  );
}
