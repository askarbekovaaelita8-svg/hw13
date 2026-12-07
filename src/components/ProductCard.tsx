import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  return (
    <button className="product-card" type="button" onClick={() => onClick(product)}>
      <span className="product-card__image-wrap">
        <img src={product.image} alt={product.imageAlt} loading="lazy" />
        <span className="product-card__arrow" aria-hidden="true">↗</span>
      </span>
      <span className="product-card__meta">{product.category}</span>
      <span className="product-card__name">{product.name}</span>
      <span className="product-card__price">{new Intl.NumberFormat("ru-KG").format(product.price)} сом</span>
    </button>
  );
}
