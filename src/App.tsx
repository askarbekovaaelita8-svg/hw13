import { useEffect, useState } from "react";
import Cart from "./components/Cart";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import ProductInfo from "./components/ProductInfo";
import ProductSpecs from "./components/ProductSpecs";
import ProductViewer from "./components/ProductViewer";
import { featuredProduct, relatedProducts } from "./data/products";
import type { CartItem, Product } from "./types";

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState("");

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(""), 2800);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  useEffect(() => {
    if (!cartOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCartOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [cartOpen]);

  const addToCart = (product: Product) => {
    setCartItems((items) => {
      const existing = items.find((item) => item.product.id === product.id);
      if (existing) {
        return items.map((item) => item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item);
      }
      return [...items, { product, quantity: 1 }];
    });
    setToast(`${product.name} добавлено в корзину`);
  };

  const changeQuantity = (productId: string, quantity: number) => {
    setCartItems((items) => quantity <= 0
      ? items.filter((item) => item.product.id !== productId)
      : items.map((item) => item.product.id === productId ? { ...item, quantity } : item));
  };

  const buyNow = () => {
    addToCart(featuredProduct);
    setCartOpen(true);
  };

  return (
    <>
      <div id="top" />
      <Header cartCount={cartCount} onCartClick={() => setCartOpen(true)} />
      <main>
        <div className="page-intro">
          <span>ГЛАВНАЯ <span>/</span> КАТАЛОГ <span>/</span> КРЕСЛА</span>
          <span>МАСТЕРСКАЯ ФОРМЫ · БИШКЕК</span>
        </div>
        <section className="product-layout" id="catalog">
          <ProductViewer />
          <ProductInfo
            product={featuredProduct}
            onAddToCart={() => addToCart(featuredProduct)}
            onBuyNow={buyNow}
          />
        </section>

        <div className="editorial-strip" id="about">
          <span className="editorial-strip__mark">F.</span>
          <p>Мы создаём вещи, которые становятся частью вашей истории. Спокойно, честно, надолго.</p>
          <span className="editorial-strip__signature">ФОРМА СЛЕДУЕТ ЗА ЧУВСТВОМ</span>
        </div>

        <section className="lower-content">
          <ProductSpecs />
          <section className="related" aria-labelledby="related-title">
            <div className="related__heading">
              <div>
                <div className="section-kicker">ПОДБОРКА FORMA</div>
                <h2 id="related-title">Вам также понравится</h2>
              </div>
              <a href="#catalog" className="text-link">Весь каталог <span aria-hidden="true">↗</span></a>
            </div>
            <div className="product-grid">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} onClick={addToCart} />
              ))}
            </div>
          </section>
        </section>

        <section className="newsletter" id="contacts">
          <div>
            <span className="section-kicker">ОСТАВАЙТЕСЬ РЯДОМ</span>
            <h2>Письма о красивом.</h2>
            <p>Новые коллекции, заметки из мастерской и немного вдохновения.</p>
          </div>
          <form className="newsletter__form" onSubmit={(event) => {
            event.preventDefault();
            setToast("Спасибо! Вы подписались на новости FORMA.");
            event.currentTarget.reset();
          }}>
            <label className="visually-hidden" htmlFor="newsletter-email">Ваш email</label>
            <input id="newsletter-email" type="email" placeholder="Ваш email" required />
            <button type="submit" aria-label="Подписаться">↗</button>
          </form>
        </section>
      </main>
      <footer className="site-footer">
        <a className="brand brand--footer" href="#top">
          <span className="brand__name">FORMA</span>
          <span className="brand__caption">STUDIO</span>
        </a>
        <span>© FORMA STUDIO 2025</span>
        <span>СДЕЛАНО С ЗАБОТОЙ В БИШКЕКЕ</span>
      </footer>

      {toast && <div className="toast" role="status">{toast}</div>}
      <Cart
        items={cartItems}
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onChangeQuantity={changeQuantity}
        onCheckout={() => {
          setCartOpen(false);
          setCartItems([]);
          setToast("Спасибо за заказ! Мы свяжемся с вами для подтверждения.");
        }}
      />
    </>
  );
}
