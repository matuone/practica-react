import Header from "../components/Header"
import useTheme from "../context/ThemeContext"

const Profile = () => {

  const { theme } = useTheme()

  return (
    <main style={{ backgroundColor: theme === "oscuro" ? "black" : "white" }}>
      <Header />
      <p>Página profile</p>

    </main>
  )
}

export default Profile