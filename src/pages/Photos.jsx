export default function Photos() {
  return (
    <section className="w3-container w3-content" style={{ maxWidth: '1100px' }}>
      <h1 className="w3-xxlarge w3-text-theme">Mis fotos</h1>
      <p>Esta ruta muestra las fotos compartidas en la red social.</p>
      <div className="w3-row-padding" style={{ margin: '0 -16px' }}>
        <div className="w3-half">
          <div className="w3-card w3-round w3-white">
            <img src="https://www.w3schools.com/w3images/lights.jpg" style={{ width: '100%' }} alt="Fotos" />
            <div className="w3-container">
              <h4>Foto 1</h4>
              <p>Captura de pantalla del proyecto de rutas en React.</p>
            </div>
          </div>
        </div>
        <div className="w3-half">
          <div className="w3-card w3-round w3-white">
            <img src="https://www.w3schools.com/w3images/nature.jpg" style={{ width: '100%' }} alt="Fotos" />
            <div className="w3-container">
              <h4>Foto 2</h4>
              <p>Imágenes de la interfaz de la RedSocial adaptada al español.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
