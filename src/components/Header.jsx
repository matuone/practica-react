import { Link } from "react-router-dom"

const Header = () => {
  return (
    <header>
      <nav>
        <ul>
          <Link to="/"> Inicio</Link>
          <Link to="/perfil"> Perfil</Link>
        </ul>
      </nav>
    </header>
  )
}

export default Header