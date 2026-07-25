import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import MateriBelajar from './pages/MateriBelajar'
import ModulAjar from './pages/ModulAjar'
import Lkpd from './pages/Lkpd'
import Glosarium from './pages/Glosarium'
import ProfilPengembang from './pages/ProfilPengembang'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/materi-belajar" element={<MateriBelajar />} />
        <Route path='/modul-ajar' element={<ModulAjar/>}/>
        <Route path="/lkpd" element={<Lkpd/>}/>
        <Route path="/glosarium" element={<Glosarium/>}/>
        <Route path="/profil-pengembang" element={<ProfilPengembang/>}/>
      </Routes>
    </>
  )
}

export default App
