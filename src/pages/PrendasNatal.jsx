import { useState } from "react";
import { Link } from "react-router-dom";
import ButtonComponent from "../components/ButtonComponent";
import { RESPONSAVEIS } from "../data/prendas";
import "./PrendasNatal.css";

export default function PrendasNatal() {
  const [responsavel, setResponsavel] = useState();

  function handleClick(nome) {
    setResponsavel(nome);
  }

  let tabContent = <p>Escolhe um responsável:</p>;
  if (responsavel) {
    if (!RESPONSAVEIS[responsavel]) {
      tabContent = <p>Não foi possível carregar as prendas.</p>;
    } else if (!RESPONSAVEIS[responsavel][0]) {
      tabContent = <p>Nenhuma prenda atribuída.</p>;
    } else {
      tabContent = (
        <ul>
          {RESPONSAVEIS[responsavel].map((prenda) => (
            <li key={prenda.id}>
              {prenda.para}: <Link to={`/prenda-detail/${prenda.id}`}>{prenda.produto}</Link>
            </li>
          ))}
        </ul>
      );
    }
  }

  return (
    <div className="prendas">
      <h2>Prendas de Natal</h2>
      <menu>
        <ButtonComponent
          isActive={responsavel == "isabella"}
          functionForClick={() => handleClick("isabella")}
        >
          Isabella
        </ButtonComponent>
        <ButtonComponent
          isActive={responsavel == "sara"}
          functionForClick={() => handleClick("sara")}
        >
          Sara
        </ButtonComponent>
        <ButtonComponent
          isActive={responsavel == "bruno"}
          functionForClick={() => handleClick("bruno")}
        >
          Bruno
        </ButtonComponent>
        <ButtonComponent
          isActive={responsavel == "antonio"}
          functionForClick={() => handleClick("antonio")}
        >
          António
        </ButtonComponent>
      </menu>
      <div>
        {tabContent}
      </div>
    </div>
  );
}