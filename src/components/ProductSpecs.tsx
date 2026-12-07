const specs = [
  ["Каркас", "Массив ясеня"],
  ["Обивка", "Букле, 100% шерсть"],
  ["Цвет", "Тёплый песочный"],
  ["Высота", "78 см"],
  ["Ширина", "64 см"],
  ["Глубина", "68 см"],
  ["Производство", "Кыргызстан"],
];

export default function ProductSpecs() {
  return (
    <section className="specs" aria-labelledby="specs-title">
      <div className="section-kicker">ПРОДУМАНО ДО ДЕТАЛЕЙ</div>
      <h2 id="specs-title">Характеристики</h2>
      <dl className="specs__list">
        {specs.map(([label, value]) => (
          <div className="specs__row" key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
