import "./cards.css";
import ComponentCard from "./ComponentCard";
import { CORE_CONCEPTS } from "../../data/coreConcepts";

export default function CardBox() {
  return (
    <div>
      <h5>Carregamento de Listas</h5>

      <div className="cards-container">
        {CORE_CONCEPTS.map((item) => (
          <ComponentCard {...item} key={item.title} />
        ))}
      </div>
    </div>
  );
}