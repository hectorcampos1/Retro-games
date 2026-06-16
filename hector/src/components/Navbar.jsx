function Navbar({
onHome,
onGames,
onConsoles,
onContact,
onRate,
}) {
return ( <nav className="navbar"> <button onClick={onHome}>Inicio</button> <button onClick={onGames}>Juegos</button> <button onClick={onConsoles}>Consolas</button> <button onClick={onContact}>Contacto</button> <button onClick={onRate}>Valoración</button> </nav>
);
}

export default Navbar;
    