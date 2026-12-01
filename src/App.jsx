import './App.css'
import { Route, Routes } from 'react-router'
import Home from './components/Home'
import CaseStudyPage from './components/CaseStudyPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/proyectos/:slug" element={<CaseStudyPage />} />
      {/* Cualquier otra ruta: el caso de estudio muestra el aviso de "no existe" */}
      <Route path="*" element={<CaseStudyPage />} />
    </Routes>
  )
}

export default App
