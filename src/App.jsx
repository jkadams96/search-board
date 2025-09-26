import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Main from './pages/Main.jsx'
import Detail from './pages/Detail.jsx'
import { useAuth } from './context/AuthContext.jsx'

function Protected({ children }) {
  const { authed } = useAuth()
  return authed ? children : <Navigate to="/login" replace />
}

export default function App(){
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Protected><Main /></Protected>} />
      <Route path="/detail/:id" element={<Protected><Detail /></Protected>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
