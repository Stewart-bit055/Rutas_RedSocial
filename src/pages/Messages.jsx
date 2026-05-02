export default function Messages() {
  return (
    <section className="w3-container w3-content" style={{ maxWidth: '1100px' }}>
      <h1 className="w3-xxlarge w3-text-theme">Mensajes</h1>
      <p>Aquí puedes ver las conversaciones rápidas y revisar los mensajes recientes.</p>

      <div className="w3-row-padding" style={{ margin: '0 -16px' }}>
        <div className="w3-half">
          <div className="w3-card w3-round w3-white">
            <div className="w3-container w3-padding">
              <h4>Mensaje de Ana</h4>
              <p className="w3-opacity">Hace 5 min</p>
              <p>Hola, ¿quieres revisar las nuevas publicaciones del grupo?</p>
            </div>
          </div>
        </div>
        <div className="w3-half">
          <div className="w3-card w3-round w3-white">
            <div className="w3-container w3-padding">
              <h4>Mensaje de Carlos</h4>
              <p className="w3-opacity">Hace 20 min</p>
              <p>¡Ya publiqué el plan para el viaje! Échale un vistazo.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
