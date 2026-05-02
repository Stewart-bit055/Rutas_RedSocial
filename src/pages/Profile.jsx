import { useState } from 'react'

export default function Profile() {
  const [requestStatus, setRequestStatus] = useState('pending')

  return (
    <section className="w3-container w3-content" style={{ maxWidth: '1100px' }}>
      <h1 className="w3-xxlarge w3-text-theme">Perfil</h1>
      <p>Ruta protegida: solo se puede ver después de iniciar sesión.</p>

      <div className="w3-row-padding" style={{ margin: '0 -16px' }}>
        <div className="w3-col l4 m6">
          <div className="w3-card w3-round w3-white">
            <div className="w3-container">
              <h4 className="w3-center">Mi perfil</h4>
              <p className="w3-center">
                <img src="https://www.w3schools.com/w3images/avatar3.png" className="w3-circle" style={{ height: 106, width: 106 }} alt="Avatar" />
              </p>
              <hr />
              <p><i className="fa fa-pencil fa-fw w3-margin-right w3-text-theme"></i> Diseñador UI</p>
              <p><i className="fa fa-home fa-fw w3-margin-right w3-text-theme"></i> Londres, Reino Unido</p>
              <p><i className="fa fa-birthday-cake fa-fw w3-margin-right w3-text-theme"></i> 1 de abril de 1988</p>
            </div>
          </div>
        </div>

        <div className="w3-col l8 m6">
          <div className="w3-card w3-round w3-white">
            <div className="w3-container w3-padding">
              <h4>Solicitudes de amistad</h4>
              <div className="w3-row w3-opacity">
                <div className="w3-half">
                  <button
                    type="button"
                    className="w3-button w3-block w3-green w3-section"
                    title="Aceptar"
                    onClick={() => setRequestStatus('accepted')}
                  >
                    <i className="fa fa-check"></i>
                  </button>
                </div>
                <div className="w3-half">
                  <button
                    type="button"
                    className="w3-button w3-block w3-red w3-section"
                    title="Rechazar"
                    onClick={() => setRequestStatus('rejected')}
                  >
                    <i className="fa fa-remove"></i>
                  </button>
                </div>
              </div>
              {requestStatus === 'accepted' && (
                <p className="w3-text-green"><strong>Solicitud aceptada.</strong> Ahora eres amigo.</p>
              )}
              {requestStatus === 'rejected' && (
                <p className="w3-text-red"><strong>Solicitud rechazada.</strong> Puedes aceptar otra más tarde.</p>
              )}
            </div>
          </div>

          <div className="w3-card w3-round w3-white w3-margin-top">
            <div className="w3-container w3-padding">
              <h4>Detalles</h4>
              <p>En esta ruta protegida puedes ver información de usuario privada y usar el diseño descargado de la plantilla.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
