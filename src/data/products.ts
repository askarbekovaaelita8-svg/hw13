import type { Product } from "../types";

export const featuredProduct: Product = {
  id: "nord-chair",
  name: "Кресло NORD",
  category: "КРЕСЛА / КОЛЛЕКЦИЯ 2025",
  price: 42_900,
  image: "",
  imageAlt: "Кресло NORD",
};

export const relatedProducts: Product[] = [
  {
    id: "line-chair",
    name: "Стул LINE",
    category: "Стул",
    price: 28_500,
    image: "/images/line-chair.svg",
    imageAlt: "Стул LINE из светлого дерева",
  },
  {
    id: "arc-table",
    name: "Столик ARC",
    category: "Столик",
    price: 19_800,
    image: "/images/arc-table.svg",
    imageAlt: "Журнальный столик ARC",
  },
  {
    id: "soft-lamp",
    name: "Светильник SOFT",
    category: "Освещение",
    price: 16_400,
    image: "/images/soft-lamp.svg",
    imageAlt: "Настольный светильник SOFT",
  },
];
