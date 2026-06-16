function Consoles({ addToCart }) {
const companies = {
Nintendo: [
{
id: 1,
name: "NES",
image: "/Imagenes/nes.jpg",
price: 99990,
},
{
id: 2,
name: "SNES",
image: "/Imagenes/snes.jpg",
price: 119990,
},
{
id: 3,
name: "Nintendo 64",
image: "/Imagenes/nintendo-64.jpg",
price: 159990,
},
{
id: 4,
name: "GameCube",
image: "/Imagenes/gamecube.jpg",
price: 149990,
},
{
id: 5,
name: "Game Boy",
image: "/Imagenes/gameboy.jpg",
price: 129990,
},
{
id: 6,
name: "Game Boy Advance",
image: "/Imagenes/gameboy-advance.jpg",
price: 139990,
},
],


Sega: [
  {
    id: 7,
    name: "Master System",
    image: "/Imagenes/master-system.jpg",
    price: 99990,
  },
  {
    id: 8,
    name: "Mega Drive",
    image: "/Imagenes/mega-drive.jpg",
    price: 149990,
  },
  {
    id: 9,
    name: "Sega Saturn",
    image: "/Imagenes/sega-saturn.jpg",
    price: 179990,
  },
  {
    id: 10,
    name: "Dreamcast",
    image: "/Imagenes/dreamcast.jpg",
    price: 199990,
  },
],

Otros: [
  {
    id: 11,
    name: "Atari 2600",
    image: "/Imagenes/atari-2600.jpg",
    price: 89990,
  },
  {
    id: 12,
    name: "Commodore 64",
    image: "/Imagenes/commodore-64.jpg",
    price: 149990,
  },
  {
    id: 13,
    name: "Amiga 500",
    image: "/Imagenes/amiga-500.jpg",
    price: 169990,
  },
  {
    id: 14,
    name: "ZX Spectrum",
    image: "/Imagenes/zx-spectrum.jpg",
    price: 129990,
  },
  {
    id: 15,
    name: "PC Engine",
    image: "/Imagenes/pc-engine.jpg",
    price: 159990,
  },
],


};

return ( <section> <h2>Catálogo de Consolas</h2>

```
  {Object.entries(companies).map(
    ([company, products]) => (
      <div key={company}>
        <h3>{company}</h3>

        <div className="product-grid">
          {products.map((console) => (
            <div
              key={console.id}
              className="product-card"
            >
              <img
                src={console.image}
                alt={console.name}
                width="200"
              />

              <h4>{console.name}</h4>

              <p>
                $
                {console.price.toLocaleString(
                  "es-CL"
                )}
              </p>

              <button
                onClick={() =>
                  addToCart(console)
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

export default Consoles;
