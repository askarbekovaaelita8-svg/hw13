import type { Product } from "../types";

interface ProductInfoProps {
  product: Product;
  onAddToCart: () => void;
  onBuyNow: () => void;
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("ru-KG").format(price);
}

export default function ProductInfo({ product, onAddToCart, onBuyNow }: ProductInfoProps) {
  return (
    <div className="product-info">
      <div className="product-info__intro">
        <div className="product-info__category">{product.category}</div>
        <h1>{product.name}</h1>
        <p className="product-info__description">
          Мягкая форма, чистые линии и природные материалы. NORD создан для медленных утренних кофе и долгих разговоров.
        </p>
        <div className="product-info__swatches" aria-label="Цвет: тёплый песочный">
          <span className="swatch swatch--sand" />
          <span className="swatch swatch--olive" />
          <span className="swatch swatch--charcoal" />
          <span className="swatch-label">Тёплый песочный</span>
        </div>
        <div className="product-info__price">{formatPrice(product.price)} <span>сом</span></div>
        <div className="stock-status"><i /> В наличии <span>·</span> Доставка 3–5 дней</div>
        <div className="product-info__actions">
          <button className="button button--primary" type="button" onClick={onAddToCart}>
            Добавить в корзину <span aria-hidden="true">↗</span>
          </button>
          <button className="button button--secondary" type="button" onClick={onBuyNow}>
            Купить сейчас
          </button>
        </div>
        <div className="product-info__note">
          <span>✳</span> Бесплатная доставка по Бишкеку
        </div>
      </div>
      <div className="product-info__details">
        <span>01 / ПРЕДМЕТЫ ДЛЯ ЖИЗНИ</span>
        <span>РАЗРАБОТАНО В БИШКЕКЕ</span>
      </div>
    </div>
  );
}
