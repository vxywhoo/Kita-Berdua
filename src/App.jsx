import Home from "./layout/Home"
import Navbar from "./components/Navbar"

function App() {
  return (
    <>
      <nav  className="top-0 fixed right-0 left-0 z-90">
        <Navbar/>
      </nav>
      <section>
        <Home />
      </section>
    </>
  )
}

export default App
