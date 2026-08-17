"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react";
import { DELIVERY } from "./config";
import { OPTION_GROUPS, PRODUCTS, type Product } from "./menu";

export type SelectedOption = {
  groupId: string;
  groupLabel: string;
  choiceId: string;
  choiceLabel: string;
  price: number;
};

export type CartLine = {
  /** id único de la línea (producto + combinación de opciones) */
  key: string;
  productId: string;
  name: string;
  basePrice: number;
  qty: number;
  options: SelectedOption[];
  note?: string;
};

export type Fulfillment = "pickup" | "delivery";

type State = { lines: CartLine[] };

type Action =
  | { type: "add"; line: CartLine }
  | { type: "setQty"; key: string; qty: number }
  | { type: "remove"; key: string }
  | { type: "clear" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "add": {
      const existing = state.lines.find((l) => l.key === action.line.key);
      if (existing) {
        return {
          lines: state.lines.map((l) =>
            l.key === action.line.key ? { ...l, qty: l.qty + action.line.qty } : l,
          ),
        };
      }
      return { lines: [...state.lines, action.line] };
    }
    case "setQty":
      return {
        lines: state.lines
          .map((l) => (l.key === action.key ? { ...l, qty: action.qty } : l))
          .filter((l) => l.qty > 0),
      };
    case "remove":
      return { lines: state.lines.filter((l) => l.key !== action.key) };
    case "clear":
      return { lines: [] };
    default:
      return state;
  }
}

export function lineUnitPrice(line: CartLine): number {
  return line.basePrice + line.options.reduce((sum, o) => sum + o.price, 0);
}

export function lineTotal(line: CartLine): number {
  return lineUnitPrice(line) * line.qty;
}

export function buildLine(
  product: Product,
  selections: Record<string, string[]>,
  qty: number,
  note: string,
): CartLine {
  const options: SelectedOption[] = [];
  for (const groupId of product.optionGroups ?? []) {
    const group = OPTION_GROUPS[groupId];
    if (!group) continue;
    for (const choiceId of selections[groupId] ?? []) {
      const choice = group.choices.find((c) => c.id === choiceId);
      if (!choice) continue;
      options.push({
        groupId: group.id,
        groupLabel: group.label,
        choiceId: choice.id,
        choiceLabel: choice.label,
        price: choice.price,
      });
    }
  }
  const signature = options.map((o) => `${o.groupId}:${o.choiceId}`).sort().join("|");
  return {
    key: `${product.id}__${signature}__${note.trim().toLowerCase()}`,
    productId: product.id,
    name: product.name,
    basePrice: product.price,
    qty,
    options,
    note: note.trim() || undefined,
  };
}

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  fulfillment: Fulfillment;
  setFulfillment: (f: Fulfillment) => void;
  add: (product: Product, selections: Record<string, string[]>, qty: number, note: string) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  activeProduct: Product | null;
  openProduct: (id: string) => void;
  closeProduct: () => void;
  /** feedback visual al agregar */
  pulse: number;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { lines: [] });
  const [fulfillment, setFulfillment] = useState<Fulfillment>("delivery");
  const [isOpen, setIsOpen] = useState(false);
  const [activeProductId, setActiveProductId] = useState<string | null>(null);
  const [pulse, setPulse] = useState(0);

  const subtotal = useMemo(
    () => state.lines.reduce((sum, l) => sum + lineTotal(l), 0),
    [state.lines],
  );
  const count = useMemo(() => state.lines.reduce((sum, l) => sum + l.qty, 0), [state.lines]);

  const deliveryFee =
    fulfillment === "delivery" && subtotal > 0 && subtotal < DELIVERY.freeFrom ? DELIVERY.fee : 0;

  const add = useCallback<CartContextValue["add"]>((product, selections, qty, note) => {
    dispatch({ type: "add", line: buildLine(product, selections, qty, note) });
    setPulse((p) => p + 1);
  }, []);

  const openProduct = useCallback((id: string) => setActiveProductId(id), []);
  const closeProduct = useCallback(() => setActiveProductId(null), []);

  const value: CartContextValue = {
    lines: state.lines,
    count,
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
    fulfillment,
    setFulfillment,
    add,
    setQty: (key, qty) => dispatch({ type: "setQty", key, qty }),
    remove: (key) => dispatch({ type: "remove", key }),
    clear: () => dispatch({ type: "clear" }),
    isOpen,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
    activeProduct: PRODUCTS.find((p) => p.id === activeProductId) ?? null,
    openProduct,
    closeProduct,
    pulse,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return ctx;
}
