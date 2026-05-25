import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Footer from './components/Footer'
import AboutPage from './pages/About'
import Navbar from './components/Navbar'
import AllModelsPage from './pages/AllModelsPage'
import { MODELS } from './data/models'
import ModelDetailsPage from './pages/ModelDetailsPage'

function App() {

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/models' element={<AllModelsPage models={MODELS} />} />
        <Route path='/about' element={<AboutPage />} />
        <Route path='/models/:id' element={<ModelDetailsPage />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
