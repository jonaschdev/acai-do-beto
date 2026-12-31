import { Hero } from "./Pages/Home/Sections/Hero/Hero";
import { Products } from "./Pages/Home/Sections/Products/Products.tsx";
import { Cart } from "./Pages/Home/Sections/Cart/Cart";
import { Contact } from "./Pages/Home/Sections/Contact/Contact";




function App() {
  return (
    <main>
      <Hero />
      <Products />
      <Cart />
      <Contact />
    </main>
  )
}

export default App