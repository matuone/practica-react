import { createContext, useContext, useState } from "react"

const ThemeContext = createContext()

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("oscuro")

  const actualizarTema = () => {
    setTheme(theme === "oscuro" ? "claro" : "oscuro")
  }


  return (
    <ThemeContext.Provider value={{ theme, actualizarTema }}>
      {children}
    </ThemeContext.Provider>
  )
}
// custom hook -> hook personalizado
const useTheme = () => useContext(ThemeContext)

export default useTheme