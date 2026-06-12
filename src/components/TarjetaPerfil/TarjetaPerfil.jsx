import "./TarjetaPerfil.css";

function TarjetaPerfil({ imagen, nombre, rol }) {
  const saludar = () => {
    alert(`¡Hola ${nombre}!`);
  };

  return (
    <div className="card">
      <img src={imagen} alt={nombre} className="card-image" />

      <div className="card-body">
        <h2>{nombre}</h2>
        <p>{rol}</p>

        <button onClick={saludar}>
          Saludar
        </button>
      </div>
    </div>
  );
}

export default TarjetaPerfil;