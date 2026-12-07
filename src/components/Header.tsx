interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
}

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 8.5h14l1 12H4l1-12Z" />
      <path d="M9 9V6a3 3 0 0 1 6 0v3" />
    </svg>
  );
}

export default function Header({ cartCount, onCartClick }: HeaderProps) {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="FORMA Studio — на главную">
        <span className="brand__name">FORMA</span>
        <span className="brand__caption">STUDIO</span>
      </a>

      <nav className="main-nav" aria-label="Главная навигация">
        <a href="#top">Главная</a>
        <a href="#catalog">Каталог</a>
        <a href="#about">О бренде</a>
        <a href="#contacts">Контакты</a>
      </nav>

      <button className="header-cart" type="button" onClick={onCartClick} aria-label={`Корзина, товаров: ${cartCount}`}>
        <BagIcon />
        <span className="header-cart__label">Корзина</span>
        <span className="cart-count" aria-live="polite">{cartCount}</span>
      </button>
    </header>
  );
}
