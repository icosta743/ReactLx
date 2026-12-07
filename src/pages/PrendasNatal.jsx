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
          Antonio
        </ButtonComponent>        
      </menu>
      <div>
        {!responsavel ? (
          <p>Escolhe um responsável:</p>
        ) : !RESPONSAVEIS[responsavel] ? (
          <p>Não foi possível carregar as prendas.</p>
        ) : RESPONSAVEIS[responsavel].length == 0 ? (
          <p>Nenhuma prenda atribuída.</p>
        ) : (
          <ul>
            {RESPONSAVEIS[responsavel].map((prenda) => (
              <li key={prenda.id}>
                {prenda.para}: {prenda.produto}{" "}
                <Link to={`/prenda-detail/${prenda.id}`}>aqui</Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}