import "./styles/App.css";
import TarjetaPerfil from "./components/TarjetaPerfil/TarjetaPerfil.jsx";
import personajes from "./data/personajes.js";

function App() {
  return (
    <div className="container">
      <h1>Perfiles de Superhéroes</h1>

      <div className="cards-container">
        {personajes.map((personaje) => (
          <TarjetaPerfil
            key={personaje.id}
            imagen={personaje.imagen}
            nombre={personaje.nombre}
            rol={personaje.rol}
          />
        ))}
      </div>
    </div>
  );
}

export default App;