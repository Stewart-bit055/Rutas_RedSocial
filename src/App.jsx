import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Explore from './pages/Explore'
import Groups from './pages/Groups'
import Events from './pages/Events'
import Photos from './pages/Photos'
import Profile from './pages/Profile'
import Messages from './pages/Messages'
import Notifications from './pages/Notifications'
import Login from './pages/Login'
import NotFound from './pages/NotFound'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/grupos" element={<Groups />} />
          <Route path="/eventos" element={<Events />} />
          <Route path="/fotos" element={<Photos />} />
          <Route path="/mensajes" element={<Messages />} />
          <Route path="/notificaciones" element={<Notifications />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}
