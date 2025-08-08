import Navbar from "./Component/Navbar/Navbar"
import Home   from "./Component/Home/Home"
import About  from "./Component/About/About"
import Work   from "./Component/Work/Work"
import Contact from "./Component/Contact/Contact"
import Footer from "./Component/Footer/Footer"

const App = () => {
  return(
    <div>
      <Navbar />
      <Home />
      <About />
      <Work />
      <Contact />
      <Footer />
    </div>
  )
}

export default App