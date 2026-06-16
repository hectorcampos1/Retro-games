function Games({ addToCart }) {
const companies = {
Nintendo: [
{
id: 1,
name: "Super Mario Bros",
image: "/Imagenes/super mario.jpg",
price: 69990,
},
{
id: 2,
name: "The Legend of Zelda",
image: "/Imagenes/the_legend_of_zelda.jpg",
price: 64990,
},
{
id: 3,
name: "Metroid",
image: "/Imagenes/MetroidI.png",
price: 59990,
},
{
id: 4,
name: "Donkey Kong",
image: "/Imagenes/donkey kong.png",
price: 49990,
},
{
id: 5,
name: "Mario & Luigi",
image: "/Imagenes/Mario y Luigi.png",
price: 54990,
},
{
id: 6,
name: "Excitebike",
image: "/Imagenes/excitebike.jpg",
price: 39990,
},
],

Sega: [
{
id: 7,
name: "Sonic The Hedgehog",
image: "/Imagenes/Sonic_the_Hedgehog.png",
price: 59990,
},
{
id: 8,
name: "Golden Axe",
image: "/Imagenes/250px-MDLabelGoldenAxe.jpg",
price: 44990,
},
{
id: 9,
name: "Phantasy Star",
image: "/Imagenes/phantasy.jpg",
price: 49990,
},
{
id: 10,
name: "Streets of Rage",
image: "/Imagenes/analisis-streets-of-rage-1991.jpg",
price: 49990,
},
],

Otros: [
{
id: 11,
name: "Pac-Man",
image: "/Imagenes/pacman.jpg",
price: 29990,
},
{
id: 12,
name: "Galaga",
image: "/Imagenes/galaga.jpg",
price: 29990,
},
{
id: 13,
name: "Frogger",
image: "/Imagenes/frogger.jpg",
price: 29990,
},
{
id: 14,
name: "Space Invaders",
image: "/Imagenes/space invaders.jpg",
price: 29990,
},
{
id: 15,
name: "Centipede",
image: "/Imagenes/centipede.jpg",
price: 29990,
},
{
id: 16,
name: "Tetris",
image: "/Imagenes/tetris.jpg",
price: 34990,
},
],
};

return ( <section> <h2>Catálogo de Juegos</h2>
{Object.entries(companies).map(
      ([company, products]) => (
        <div key={company}>
          <h3>{company}</h3>

          <div className="product-grid">
            {products.map((game) => (
              <div
                key={game.id}
                className="product-card"
              >
                <img
                  src={game.image}
                  alt={game.name}
                />

                <h4>{game.name}</h4>

                <p>
                  $
                  {game.price.toLocaleString(
                    "es-CL"
                  )}
                </p>

                <button
                  onClick={() =>
                    addToCart(game)
                  }
                >
                  Comprar
                </button>
              </div>
            ))}
          </div>
        </div>
      )
    )}
  </section>  
);
}

export default Games;