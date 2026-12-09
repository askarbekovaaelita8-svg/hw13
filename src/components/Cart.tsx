import type { CartItem } from "../types";

interface CartProps {
  items: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onChangeQuantity: (productId: string, quantity: number) => void;
  onCheckout: () => void;
}

export default function Cart({ items, isOpen, onClose, onChangeQuantity, onCheckout }: CartProps) {
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="cart-overlay" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <aside className="cart-panel" aria-label="Корзина" aria-modal="true" role="dialog">
        <div className="cart-panel__header">
          <div>
            <span className="section-kicker">ВАШ ВЫБОР</span>
            <h2>Корзина <span>({items.reduce((sum, item) => sum + item.quantity, 0)})</span></h2>
          </div>
          <button className="cart-close" type="button" onClick={onClose} aria-label="Закрыть корзину">×</button>
        </div>
        {items.length === 0 ? (
          <div className="cart-empty">
            <span className="cart-empty__icon">○</span>
            <p>Пока здесь ничего нет</p>
            <span>Выберите предмет, который станет частью вашего дома.</span>
            <button type="button" className="button button--primary" onClick={onClose}>Перейти к покупкам</button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map(({ product, quantity }) => (
                <div className="cart-item" key={product.id}>
                  <img src={product.image || `${import.meta.env.BASE_URL}images/line-chair.svg`} alt="" />
                  <div className="cart-item__info">
                    <span className="product-card__meta">{product.category}</span>
                    <strong>{product.name}</strong>
                    <span>{new Intl.NumberFormat("ru-KG").format(product.price)} сом</span>
                    <div className="quantity-control" aria-label={`Количество товара ${product.name}`}>
                      <button type="button" aria-label="Уменьшить количество" onClick={() => onChangeQuantity(product.id, quantity - 1)}>−</button>
                      <span>{quantity}</span>
                      <button type="button" aria-label="Увеличить количество" onClick={() => onChangeQuantity(product.id, quantity + 1)}>+</button>
                    </div>
                  </div>
                  <button className="cart-remove" type="button" onClick={() => onChangeQuantity(product.id, 0)} aria-label={`Удалить ${product.name}`}>×</button>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <div><span>Итого</span><strong>{new Intl.NumberFormat("ru-KG").format(total)} сом</strong></div>
              <p>Стоимость доставки уточнит менеджер</p>
              <button className="button button--primary" type="button" onClick={onCheckout}>
                Оформить заказ <span aria-hidden="true">↗</span>
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
