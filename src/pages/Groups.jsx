export default function Groups() {
  return (
    <section className="w3-container w3-content" style={{ maxWidth: '1100px' }}>
      <h1 className="w3-xxlarge w3-text-theme">Mis grupos</h1>
      <p>Esta ruta muestra los grupos de la red social. Se abre al hacer clic en el botón "Mis grupos".</p>
      <div className="w3-card w3-round w3-white w3-padding">
        <h4>Grupo de estudio</h4>
        <p>Comparte recursos, videos y material para el tema de rutas en React.</p>
      </div>
      <div className="w3-card w3-round w3-white w3-padding w3-margin-top">
        <h4>Grupo de diseño</h4>
        <p>Encuentra ideas y ejemplos para mejorar la UI de tu RedSocial.</p>
      </div>
    </section>
  )
}
