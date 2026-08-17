/**
 * DATOS DE DEMO — reemplazar por el menú real de Milonga.
 * Precios en pesos chilenos (enteros, sin decimales).
 */

export type OptionChoice = {
  id: string;
  label: string;
  price: number;
  hint?: string;
};

export type OptionGroup = {
  id: string;
  label: string;
  /** "single" = radio (obligatorio) · "multi" = checkboxes (opcional) */
  type: "single" | "multi";
  max?: number;
  choices: OptionChoice[];
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  categoryId: string;
  /** Ilustración de respaldo mientras no hay foto */
  art: "milanesa" | "sandwich" | "papas" | "bebida";
  /** Ruta de la foto real, ej: "/menu/napolitana.jpg" */
  image?: string;
  tags?: string[];
  badge?: "top" | "nuevo" | "veggie" | "picante";
  optionGroups?: string[];
};

export type Category = {
  id: string;
  name: string;
  short: string;
  description: string;
  emoji: string;
};

export const CATEGORIES: Category[] = [
  {
    id: "milanesas",
    name: "Milanesas",
    short: "Milanesas",
    description: "Finas, crocantes y del porte del plato. Van con guarnición a elección.",
    emoji: "🍽️",
  },
  {
    id: "sanguches",
    name: "Sánguches",
    short: "Sánguches",
    description: "Pan del día, carne al corte y armado a la vista.",
    emoji: "🥪",
  },
  {
    id: "extras",
    name: "Para acompañar",
    short: "Extras",
    description: "Papas, ensaladas y algo para bajarlo.",
    emoji: "🍟",
  },
];

export const OPTION_GROUPS: Record<string, OptionGroup> = {
  guarnicion: {
    id: "guarnicion",
    label: "Elige tu guarnición",
    type: "single",
    choices: [
      { id: "papas-fritas", label: "Papas fritas", price: 0 },
      { id: "pure", label: "Puré casero", price: 0 },
      { id: "ensalada", label: "Ensalada a la chilena", price: 0 },
      { id: "papas-cheddar", label: "Papas con cheddar y tocino", price: 1900 },
    ],
  },
  pan: {
    id: "pan",
    label: "Elige tu pan",
    type: "single",
    choices: [
      { id: "frica", label: "Frica", price: 0 },
      { id: "marraqueta", label: "Marraqueta", price: 0 },
      { id: "ciabatta", label: "Ciabatta artesanal", price: 700 },
    ],
  },
  adicionales: {
    id: "adicionales",
    label: "Adicionales",
    type: "multi",
    choices: [
      { id: "queso", label: "Queso extra", price: 900 },
      { id: "huevo", label: "Huevo frito", price: 800 },
      { id: "palta", label: "Palta", price: 1200 },
      { id: "tocino", label: "Tocino crocante", price: 1400 },
      { id: "cebolla", label: "Cebolla caramelizada", price: 700 },
    ],
  },
  salsas: {
    id: "salsas",
    label: "Salsas",
    type: "multi",
    max: 3,
    choices: [
      { id: "mayo-casera", label: "Mayo casera", price: 0 },
      { id: "chimichurri", label: "Chimichurri", price: 0 },
      { id: "ketchup", label: "Ketchup", price: 0 },
      { id: "merken", label: "Alioli de merkén", price: 500 },
    ],
  },
};

export const PRODUCTS: Product[] = [
  // ── Milanesas ──────────────────────────────────────────────
  {
    id: "mila-napolitana",
    name: "Milanesa Napolitana",
    description:
      "Milanesa de vacuno, salsa de tomate lenta, jamón y mozzarella gratinada al horno.",
    price: 8900,
    categoryId: "milanesas",
    art: "milanesa",
    badge: "top",
    tags: ["La más pedida"],
    optionGroups: ["guarnicion", "adicionales"],
  },
  {
    id: "mila-caballo",
    name: "Milanesa a Caballo",
    description: "La clásica de vacuno coronada con dos huevos fritos de campo.",
    price: 8400,
    categoryId: "milanesas",
    art: "milanesa",
    optionGroups: ["guarnicion", "adicionales"],
  },
  {
    id: "mila-pollo",
    name: "Milanesa de Pollo",
    description: "Pechuga apanada en pan rallado con ajo y perejil. Liviana y crocante.",
    price: 7500,
    categoryId: "milanesas",
    art: "milanesa",
    optionGroups: ["guarnicion", "adicionales"],
  },
  {
    id: "mila-completa",
    name: "Milanesa Completa Milonga",
    description:
      "Vacuno, jamón, queso, huevo y papas fritas encima. La que se comparte (o no).",
    price: 9900,
    categoryId: "milanesas",
    art: "milanesa",
    badge: "nuevo",
    tags: ["Alcanza para dos"],
    optionGroups: ["guarnicion", "adicionales"],
  },
  {
    id: "mila-maryland",
    name: "Suprema Maryland",
    description: "Suprema de pollo, choclo cremoso, plátano frito y tocino crocante.",
    price: 9400,
    categoryId: "milanesas",
    art: "milanesa",
    optionGroups: ["guarnicion", "adicionales"],
  },

  // ── Sánguches ──────────────────────────────────────────────
  {
    id: "sang-churrasco",
    name: "Churrasco Milonga",
    description: "Lomo liso al corte, queso fundido, tomate, palta y mayo casera.",
    price: 7900,
    categoryId: "sanguches",
    art: "sandwich",
    badge: "top",
    optionGroups: ["pan", "adicionales", "salsas"],
  },
  {
    id: "sang-milanesa",
    name: "Sánguche de Milanesa",
    description: "Milanesa fina recién frita, lechuga, tomate y mayo de la casa.",
    price: 7200,
    categoryId: "sanguches",
    art: "sandwich",
    optionGroups: ["pan", "adicionales", "salsas"],
  },
  {
    id: "sang-chacarero",
    name: "Chacarero Porteño",
    description: "Lomo, porotos verdes, tomate y ají verde. Picante de verdad.",
    price: 7600,
    categoryId: "sanguches",
    art: "sandwich",
    badge: "picante",
    optionGroups: ["pan", "adicionales", "salsas"],
  },
  {
    id: "sang-barros",
    name: "Barros Luco Milonga",
    description: "Carne mechada y queso mantecoso fundido. Sin vueltas.",
    price: 6900,
    categoryId: "sanguches",
    art: "sandwich",
    optionGroups: ["pan", "adicionales", "salsas"],
  },
  {
    id: "sang-veggie",
    name: "Veggie de Berenjena",
    description: "Milanesa de berenjena, rúcula, queso de cabra y pesto de albahaca.",
    price: 7400,
    categoryId: "sanguches",
    art: "sandwich",
    badge: "veggie",
    optionGroups: ["pan", "adicionales", "salsas"],
  },

  // ── Extras ─────────────────────────────────────────────────
  {
    id: "ext-papas",
    name: "Papas fritas",
    description: "Corte grueso, doble fritura, sal de mar.",
    price: 3200,
    categoryId: "extras",
    art: "papas",
  },
  {
    id: "ext-papas-cheddar",
    name: "Papas cheddar y tocino",
    description: "Papas rústicas, salsa cheddar y tocino crocante.",
    price: 4900,
    categoryId: "extras",
    art: "papas",
    badge: "top",
  },
  {
    id: "ext-bebida",
    name: "Bebida en lata 350cc",
    description: "Coca-Cola, Zero, Sprite o Fanta.",
    price: 1500,
    categoryId: "extras",
    art: "bebida",
  },
  {
    id: "ext-limonada",
    name: "Limonada de menta 500cc",
    description: "Hecha en el momento, poco dulce.",
    price: 2600,
    categoryId: "extras",
    art: "bebida",
  },
];

export const BADGE_LABEL: Record<NonNullable<Product["badge"]>, string> = {
  top: "Más pedido",
  nuevo: "Nuevo",
  veggie: "Veggie",
  picante: "Picante",
};

export function productsByCategory(categoryId: string): Product[] {
  return PRODUCTS.filter((p) => p.categoryId === categoryId);
}
