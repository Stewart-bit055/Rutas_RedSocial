import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const initialPosts = [
  {
    id: 1,
    author: 'Juan Pérez',
    time: '1 min',
    content: 'Esta es la página principal convertida a React y traducida completamente al español.',
    image: 'https://www.w3schools.com/w3images/lights.jpg',
    likes: 3,
    comments: ['¡Excelente trabajo!'],
    commentOpen: false,
    commentText: '',
  },
  {
    id: 2,
    author: 'Ana García',
    time: '16 min',
    content: 'Adapta los botones de la plantilla para que abran nuevas rutas dentro de React Router.',
    image: null,
    likes: 2,
    comments: [],
    commentOpen: false,
    commentText: '',
  },
  {
    id: 3,
    author: 'María López',
    time: '32 min',
    content: 'Explora la aplicación y prueba las rutas del menú para ver cómo funciona React Router.',
    image: 'https://www.w3schools.com/w3images/nature.jpg',
    likes: 1,
    comments: [],
    commentOpen: false,
    commentText: '',
  },
]

export default function Home() {
  const navigate = useNavigate()
  const [newPostText, setNewPostText] = useState('')
  const [posts, setPosts] = useState(initialPosts)
  const [friendRequestStatus, setFriendRequestStatus] = useState('pending')

  const handlePublish = () => {
    const trimmedText = newPostText.trim()
    if (!trimmedText) {
      return
    }

    const newPost = {
      id: Date.now(),
      author: 'Tú',
      time: 'Ahora',
      content: trimmedText,
      image: null,
      likes: 0,
      comments: [],
      commentOpen: false,
      commentText: '',
    }

    setPosts([newPost, ...posts])
    setNewPostText('')
  }

  const handleLike = (postId) => {
    setPosts(posts.map((post) => {
      if (post.id === postId) {
        return { ...post, likes: post.likes + 1 }
      }
      return post
    }))
  }

  const toggleCommentBox = (postId) => {
    setPosts(posts.map((post) => {
      if (post.id === postId) {
        return { ...post, commentOpen: !post.commentOpen }
      }
      return post
    }))
  }

  const handleCommentChange = (postId, value) => {
    setPosts(posts.map((post) => {
      if (post.id === postId) {
        return { ...post, commentText: value }
      }
      return post
    }))
  }

  const submitComment = (postId) => {
    setPosts(posts.map((post) => {
      if (post.id === postId) {
        const comment = post.commentText.trim()
        if (!comment) return post

        return {
          ...post,
          comments: [...post.comments, comment],
          commentText: '',
          commentOpen: true,
        }
      }
      return post
    }))
  }

  const handleAcceptRequest = () => {
    setFriendRequestStatus('accepted')
  }

  const handleRejectRequest = () => {
    setFriendRequestStatus('rejected')
  }

  return (
    <div className="w3-theme-l5">
      <div className="w3-top">
        <div className="w3-bar w3-theme-d2 w3-left-align w3-large">
          <a
            href="#"
            className="w3-bar-item w3-button w3-hide-medium w3-hide-large w3-right w3-padding-large w3-hover-white w3-large w3-theme-d2"
            onClick={(event) => event.preventDefault()}
          >
            <i className="fa fa-bars"></i>
          </a>
          <a
            href="#"
            className="w3-bar-item w3-button w3-padding-large w3-theme-d4"
            onClick={(event) => {
              event.preventDefault()
              navigate('/')
            }}
          >
            <i className="fa fa-home w3-margin-right"></i>RedSocial
          </a>
          <a
            href="#"
            className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white"
            title="Explorar"
            onClick={(event) => {
              event.preventDefault()
              navigate('/explore')
            }}
          >
            <i className="fa fa-globe"></i>
          </a>
          <a
            href="#"
            className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white"
            title="Perfil"
            onClick={(event) => {
              event.preventDefault()
              navigate('/profile')
            }}
          >
            <i className="fa fa-user"></i>
          </a>
          <a
            href="#"
            className="w3-bar-item w3-button w3-hide-small w3-padding-large w3-hover-white"
            title="Mensajes"
            onClick={(event) => {
              event.preventDefault()
              navigate('/mensajes')
            }}
          >
            <i className="fa fa-envelope"></i>
          </a>
          <div className="w3-dropdown-hover w3-hide-small">
            <button
              type="button"
              className="w3-button w3-padding-large"
              title="Notificaciones"
              onClick={() => navigate('/notificaciones')}
            >
              <i className="fa fa-bell"></i>
              <span className="w3-badge w3-right w3-small w3-green">3</span>
            </button>
            <div className="w3-dropdown-content w3-card-4 w3-bar-block" style={{ width: 300 }}>
              <a href="#" className="w3-bar-item w3-button">Nueva solicitud de amistad</a>
              <a href="#" className="w3-bar-item w3-button">Juan publicó en tu muro</a>
              <a href="#" className="w3-bar-item w3-button">Ana comentó tu publicación</a>
            </div>
          </div>
          <a
            href="#"
            className="w3-bar-item w3-button w3-hide-small w3-right w3-padding-large w3-hover-white"
            title="Mi cuenta"
            onClick={(event) => {
              event.preventDefault()
              navigate('/profile')
            }}
          >
            <img src="https://www.w3schools.com//w3images/avatar2.png" className="w3-circle" style={{ height: 23, width: 23 }} alt="Avatar" />
          </a>
        </div>
      </div>

      <div className="w3-container w3-content" style={{ maxWidth: '1400px', marginTop: '80px' }}>
        <div className="w3-row">
          <div className="w3-col m3">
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
            <br />

            <div className="w3-card w3-round">
              <div className="w3-white">
                <button type="button" className="w3-button w3-block w3-theme-l1 w3-left-align" onClick={() => navigate('/grupos')}>
                  <i className="fa fa-circle-o-notch fa-fw w3-margin-right"></i> Mis grupos
                </button>
                <button type="button" className="w3-button w3-block w3-theme-l1 w3-left-align" onClick={() => navigate('/eventos')}>
                  <i className="fa fa-calendar-check-o fa-fw w3-margin-right"></i> Mis eventos
                </button>
                <button type="button" className="w3-button w3-block w3-theme-l1 w3-left-align" onClick={() => navigate('/fotos')}>
                  <i className="fa fa-users fa-fw w3-margin-right"></i> Mis fotos
                </button>
              </div>
            </div>
            <br />

            <div className="w3-card w3-round w3-white w3-hide-small">
              <div className="w3-container">
                <p>Intereses</p>
                <p>
                  <span className="w3-tag w3-small w3-theme-d5">Noticias</span>
                  <span className="w3-tag w3-small w3-theme-d4">RedSocial</span>
                  <span className="w3-tag w3-small w3-theme-d3">Amigos</span>
                  <span className="w3-tag w3-small w3-theme-d2">Viajes</span>
                </p>
              </div>
            </div>
            <br />

            <div className="w3-container w3-display-container w3-round w3-theme-l4 w3-border w3-theme-border w3-margin-bottom w3-hide-small">
              <span className="w3-button w3-theme-l3 w3-display-topright" onClick={(event) => event.currentTarget.parentElement.style.display = 'none'}>
                <i className="fa fa-remove"></i>
              </span>
              <p><strong>¡Hola!</strong></p>
              <p>Las personas están viendo tu perfil. Descubre quiénes son.</p>
            </div>
          </div>

          <div className="w3-col m7">
            <div className="w3-row-padding">
              <div className="w3-col m12">
                <div className="w3-card w3-round w3-white">
                  <div className="w3-container w3-padding">
                    <h6 className="w3-opacity">Escribe una nueva publicación</h6>
                    <textarea
                      className="w3-input w3-border"
                      rows="4"
                      value={newPostText}
                      onChange={(event) => setNewPostText(event.target.value)}
                      placeholder="¿Qué estás pensando?"
                    />
                    <button type="button" className="w3-button w3-theme w3-margin-top" onClick={handlePublish}>
                      <i className="fa fa-pencil"></i> Publicar
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {posts.map((post) => (
              <div key={post.id} className="w3-container w3-card w3-white w3-round w3-margin">
                <br />
                <img src="https://www.w3schools.com/w3images/avatar2.png" alt="Avatar" className="w3-left w3-circle w3-margin-right" style={{ width: 60 }} />
                <span className="w3-right w3-opacity">{post.time}</span>
                <h4>{post.author}</h4>
                <br />
                <hr className="w3-clear" />
                <p>{post.content}</p>
                {post.image && (
                  <img src={post.image} style={{ width: '100%' }} className="w3-margin-bottom" alt="Post" />
                )}
                <p>
                  <button type="button" className="w3-button w3-theme-d1 w3-margin-bottom" onClick={() => handleLike(post.id)}>
                    <i className="fa fa-thumbs-up"></i> Me gusta ({post.likes})
                  </button>
                  <button type="button" className="w3-button w3-theme-d2 w3-margin-bottom" onClick={() => toggleCommentBox(post.id)}>
                    <i className="fa fa-comment"></i> Comentar ({post.comments.length})
                  </button>
                </p>

                {post.commentOpen && (
                  <div className="w3-margin-top">
                    <textarea
                      className="w3-input w3-border"
                      rows="2"
                      value={post.commentText}
                      onChange={(event) => handleCommentChange(post.id, event.target.value)}
                      placeholder="Escribe un comentario..."
                    />
                    <button type="button" className="w3-button w3-theme-l1 w3-margin-top" onClick={() => submitComment(post.id)}>
                      Enviar comentario
                    </button>
                  </div>
                )}

                {post.comments.length > 0 && (
                  <div className="w3-margin-top">
                    <h5>Comentarios</h5>
                    {post.comments.map((comment, index) => (
                      <div key={index} className="w3-container w3-light-grey w3-round w3-padding-small w3-margin-bottom">
                        {comment}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="w3-col m2">
            <div className="w3-card w3-round w3-white w3-center">
              <div className="w3-container">
                <p>Próximos eventos:</p>
                <img src="https://www.w3schools.com/w3images/forest.jpg" alt="Forest" style={{ width: '100%' }} />
                <p><strong>Fiesta</strong></p>
                <p>Viernes 15:00</p>
                <p>
                  <button type="button" className="w3-button w3-block w3-theme-l4">Info</button>
                </p>
              </div>
            </div>
            <br />
            <div className="w3-card w3-round w3-white w3-center">
              <div className="w3-container">
                <p>Solicitud de amistad</p>
                <img src="https://www.w3schools.com/w3images/avatar6.png" alt="Avatar" style={{ width: '50%' }} />
                <br />
                <span>Laura Díaz</span>
                <div className="w3-row w3-opacity">
                  <div className="w3-half">
                    <button type="button" className="w3-button w3-block w3-green w3-section" title="Aceptar" onClick={handleAcceptRequest}>
                      <i className="fa fa-check"></i>
                    </button>
                  </div>
                  <div className="w3-half">
                    <button type="button" className="w3-button w3-block w3-red w3-section" title="Rechazar" onClick={handleRejectRequest}>
                      <i className="fa fa-remove"></i>
                    </button>
                  </div>
                </div>
                {friendRequestStatus === 'accepted' && (
                  <p className="w3-text-green"><strong>Solicitud aceptada.</strong> ¡Ahora son amigos!</p>
                )}
                {friendRequestStatus === 'rejected' && (
                  <p className="w3-text-red"><strong>Solicitud rechazada.</strong></p>
                )}
              </div>
            </div>
            <br />
            <div className="w3-card w3-round w3-white w3-padding-16 w3-center">
              <p>Publicidad</p>
            </div>
            <br />
            <div className="w3-card w3-round w3-white w3-padding-32 w3-center">
              <p><i className="fa fa-bug w3-xxlarge"></i></p>
            </div>
          </div>
        </div>
      </div>

      <footer className="w3-container w3-theme-d3 w3-padding-16">
        <h5>Pie de página</h5>
      </footer>
      <footer className="w3-container w3-theme-d5">
        <p>
          Creado con <a href="https://www.w3schools.com/w3css/default.asp" target="_blank" rel="noreferrer">w3.css</a>
        </p>
      </footer>
    </div>
  )
}
