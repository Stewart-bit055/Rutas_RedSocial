import { useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()

  const handleLogin = () => {
    localStorage.setItem('redsocial_user', 'authenticated')
    navigate('/profile', { replace: true })
  }

  return (
    <section className="w3-container w3-content" style={{ maxWidth: '700px' }}>
      <div className="w3-card w3-round w3-white w3-padding">
        <h1>Iniciar sesión</h1>
        <p>Usa este botón para simular el acceso a la ruta protegida de Perfil.</p>
        <button className="w3-button w3-theme" onClick={handleLogin}>
          Entrar a Perfil
        </button>
      </div>
    </section>
  )
}
