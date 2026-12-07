import "./ShoppingList.css";
import ShoppingItem from "./ShoppingItem";
import { SHOPPING_LIST } from "../../data/shoppingList";

export default function ShoppingList() {
  return (
    <div className="shopping-list">
      <h5>Lista de Compras</h5>

      <div className="shopping-container">
        {SHOPPING_LIST.map((produto) => (
          <ShoppingItem
            key={produto.id}
            item={produto.item}
            quantidade={produto.quantidade}
          />
        ))}
      </div>
    </div>
  );
}