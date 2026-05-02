export default function Notifications() {
  const notifications = [
    'Nueva solicitud de amistad de Laura Díaz',
    'Juan publicó en tu muro',
    'Ana comentó tu publicación',
  ]

  return (
    <section className="w3-container w3-content" style={{ maxWidth: '1100px' }}>
      <h1 className="w3-xxlarge w3-text-theme">Notificaciones</h1>
      <p>Revisa las alertas recientes de tus publicaciones y solicitudes.</p>

      <div className="w3-card w3-round w3-white w3-padding">
        {notifications.map((notification, index) => (
          <div key={index} className="w3-bar w3-border-bottom w3-padding-16">
            <div className="w3-bar-item">
              <span className="w3-large">{notification}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
