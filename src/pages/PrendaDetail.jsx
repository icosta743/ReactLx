import { Link, useParams } from "react-router-dom";
import { PRENDAS } from "../data/prendas";
import "./PrendasNatal.css";

export default function PrendaDetail() {
  let { name } = useParams();

  return (
    <div className="prendas">
      {!PRENDAS[name] ? (
        <p>Este produto não existe. Volta <Link to="/prendas-natal">aqui</Link></p>
      ) : (
        <div>
          <h2>{PRENDAS[name].produto}</h2>
          <p>Para: {PRENDAS[name].para}</p>
          <p>Preço: {PRENDAS[name].preco}</p>
          <p>Loja: {PRENDAS[name].loja}</p>
          <Link to="/prendas-natal">Voltar</Link>
        </div>
      )}
    </div>
  );
}