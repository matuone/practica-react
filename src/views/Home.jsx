import Header from "../components/Header"
import useTheme from "../context/ThemeContext"

const Home = () => {
  const { theme, actualizarTema } = useTheme()


  return (
    <main style={{ backgroundColor: theme === "claro" ? "white" : "black" }}>
      <Header />
      <p>Página home</p>
      <button onClick={actualizarTema}>Cambiar tema</button>
    </main>
  )
}

export default Home