import { IProduct } from "@/interfaces/product.interface";
import Image from "next/image";
import Link from "next/link";

interface CardProps {
  product: IProduct;
}

function Card({ product }: CardProps) {
  return (
    <div className="w-[350px] h-[600px] border-2">
      <Image
        src={product.image}
        alt={`product image ${product.name}`}
        width={350}
        height={300}
      />
      <Link href={`product/${product.id}`}>
        <h3>{product.name}</h3>
      </Link>
      <p className="overflow-">{product.description}</p>
      <p>{product.price}</p>
      <Link
        href={`product/${product.id}`}
        className="border border-black bg-OrangeCustom rounded-xl"
      >
        Ver producto
      </Link>
    </div>
  );
}

export default Card;
