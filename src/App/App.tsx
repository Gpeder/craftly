import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar"
import { CartProvider } from "@/context/cart_provider"
import { CartDrawer } from "@/components/ui/cart_drawer"

function App() {
  return (
    <CartProvider>
      <Navbar />
      <CartDrawer />
      <Footer />
    </CartProvider>
  )
}

export default App
