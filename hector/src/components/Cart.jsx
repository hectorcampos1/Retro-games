function Cart({ cart, removeFromCart, goHome }) {
const total = cart.reduce(
(sum, item) => sum + item.price,
0
);

return ( <section> <h2>Mi Carrito</h2>


  {cart.length === 0 ? (
    <p>Tu carrito está vacío.</p>
  ) : (
    <>
      {cart.map((item, index) => (
        <div key={index} className="cart-item">
          <h3>{item.name}</h3>
          <p>
            ${item.price.toLocaleString("es-CL")}
          </p>

          <button
            onClick={() => removeFromCart(index)}
          >
            Eliminar
          </button>
        </div>
      ))}

      <h3>
        Total: $
        {total.toLocaleString("es-CL")}
      </h3>
    </>
  )}

  <button onClick={goHome}>
    Seguir Comprando
  </button>
</section>


);
}

export default Cart;
