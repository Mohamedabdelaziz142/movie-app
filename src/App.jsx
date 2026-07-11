import NavBar from "./components/Navbar/Navbar"
import { Outlet } from "react-router-dom"

function App() {
  return (
    <div className="main-page">
      <NavBar />
      <Outlet /> 
    </div>
  )
}

export default App