import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import MateriBelajar from "./pages/MateriBelajar";
import ModulAjar from "./pages/ModulAjar";
import Lkpd from "./pages/Lkpd";
import Glosarium from "./pages/Glosarium";
import ProfilPengembang from "./pages/ProfilPengembang";
import Footer from "./components/Footer";
import MateriDetail from "./pages/MateriDetail";
import ModulAjarDetail from "./pages/ModulAjarDetail";
import LkpdDetail from "./pages/LkpdDetail";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/materi-belajar" element={<MateriBelajar />} />
          <Route path="/materi-belajar/:slug" element={<MateriDetail />} />
          <Route path="/modul-ajar" element={<ModulAjar />} />
          <Route path="/modul-ajar/:slug" element={<ModulAjarDetail />} />
          <Route path="/lkpd" element={<Lkpd />} />
          <Route path="/lkpd/:slug" element={<LkpdDetail />} />
          <Route path="/glosarium" element={<Glosarium />} />
          <Route path="/profil-pengembang" element={<ProfilPengembang />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
