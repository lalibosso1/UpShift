import './App.css'
import Dashboard from './pages/Dashboard/Dashboard'
import Home from './pages/Home/Home'
import CourseDetail from './pages/Course/CourseDetail'
import UserLayout from './components/UserArea/UserLayout'
import MyCourses from './pages/MyCourses/MyCourses'
import ChangePassword from './pages/ChangePassword/ChangePassword'
import Login from './pages/Login/Login'
import TodosCursos from './pages/TodosCursos/TodosCursos'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route exact path="/" element={<Home />} />
          <Route path="/curso/:id" element={<CourseDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cursos" element={<TodosCursos />} />

          
          {/* Rotas da área do usuário com layout compartilhado */}
          <Route element={<UserLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/meus-cursos" element={<MyCourses />} />
            <Route path="/alterar-senha" element={<ChangePassword />} />
          </Route>
        </Routes>
      </Router>
    </>
  )
}

export default App