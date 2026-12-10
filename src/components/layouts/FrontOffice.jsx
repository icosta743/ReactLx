import { Link, Outlet } from "react-router-dom";

//elementos a expandir para todas as rotas
export default function FrontOffice(){

    return <>
    <nav>
        <Link to="/">Home</Link> | <Link to="/content">Conteúdo</Link> | <Link to="/courses">Cursos</Link> | <Link to="/prendas-natal">Prendas de Natal</Link> | <Link to="/personagens">Rick & Morty</Link> | <Link to="/holidays">Holidays</Link>
    </nav>
        <Outlet/>
    <footer>
        <p>Rodapé</p>
    </footer>
     </>
}