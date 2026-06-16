import { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Games from "./components/Games";
import Consoles from "./components/Consoles";
import Contact from "./components/Contact";
import Rating from "./components/Rating";
import Cart from "./components/Cart";

function App() {
const [section, setSection] = useState("about");
const [cart, setCart] = useState([]);

const addToCart = (product) => {
setCart([...cart, product]);
};

const removeFromCart = (index) => {
setCart(
cart.filter((_, i) => i !== index)
);
};

return ( <div className="App"> <Header />


  <Navbar
    onHome={() => setSection("about")}
    onGames={() => setSection("games")}
    onConsoles={() =>
      setSection("consoles")
    }
    onContact={() =>
      setSection("contact")
    }
    onRate={() =>
      setSection("rating")
    }
  />

  <div className="cart-button">
    <button
      onClick={() =>
        setSection("cart")
      }
    >
      🛒 Carrito ({cart.length})
    </button>
  </div>

  {section === "about" && <About />}

  {section === "games" && (
    <Games addToCart={addToCart} />
  )}

  {section === "consoles" && (
    <Consoles addToCart={addToCart} />
  )}

  {section === "contact" && (
    <Contact />
  )}

  {section === "rating" && (
    <Rating />
  )}

  {section === "cart" && (
    <Cart
      cart={cart}
      removeFromCart={removeFromCart}
      goHome={() =>
        setSection("about")
      }
    />
  )}
</div>


);
}

export default App;
