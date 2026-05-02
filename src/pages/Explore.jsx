export default function Explore() {
  return (
    <section className="w3-container w3-content" style={{ maxWidth: '1100px' }}>
      <h1 className="w3-xxlarge w3-text-theme">Explorar</h1>
      <p>
        Navega por las publicaciones públicas de la RedSocial. Esta sección refleja el contenido descargado de la plantilla,
        con cards y post destacados.
      </p>

      <div className="w3-row-padding" style={{ margin: '0 -16px' }}>
        <div className="w3-half">
          <div className="w3-card w3-round w3-white">
            <div className="w3-container w3-padding">
              <h4>Publicación 1</h4>
              <p className="w3-opacity">5 min</p>
              <p>Contenido de ejemplo sobre rutas y páginas en React siguiendo la plantilla de RedSocial.</p>
              <button className="w3-button w3-theme-d1 w3-margin-bottom">
                <i className="fa fa-thumbs-up"></i> Me gusta
              </button>
              <button className="w3-button w3-theme-d2 w3-margin-bottom">
                <i className="fa fa-comment"></i> Comentar
              </button>
            </div>
          </div>
        </div>

        <div className="w3-half">
          <div className="w3-card w3-round w3-white">
            <div className="w3-container w3-padding">
              <h4>Publicación 2</h4>
              <p className="w3-opacity">12 min</p>
              <p>Este ejercicio adapta las páginas descargadas de Drive a una aplicación React con React Router.</p>
              <button className="w3-button w3-theme-d1 w3-margin-bottom">
                <i className="fa fa-thumbs-up"></i> Me gusta
              </button>
              <button className="w3-button w3-theme-d2 w3-margin-bottom">
                <i className="fa fa-comment"></i> Comentar
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="w3-row-padding" style={{ margin: '0 -16px' }}>
        <div className="w3-half">
          <div className="w3-card w3-round w3-white">
            <div className="w3-container w3-padding">
              <h4>Publicación 3</h4>
              <p className="w3-opacity">30 min</p>
              <p>La aplicación ya usa las mismas clases de estilo de la plantilla original descargada.</p>
              <button className="w3-button w3-theme-d1 w3-margin-bottom">
                <i className="fa fa-thumbs-up"></i> Me gusta
              </button>
              <button className="w3-button w3-theme-d2 w3-margin-bottom">
                <i className="fa fa-comment"></i> Comentar
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
