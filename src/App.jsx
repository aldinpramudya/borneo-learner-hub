import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 to-slate-800 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 space-y-6">
        <div className="flex items-center justify-center w-16 h-16 bg-purple-600 rounded-full mx-auto">
          <span className="text-white text-2xl font-bold">✓</span>
        </div>

        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-gray-900">
            Tailwind Berhasil Jalan 🎉
          </h1>
          <p className="text-gray-500 text-sm">
            Kalau tampilan ini punya warna, bayangan, dan rounded corner —
            berarti konfigurasi Tailwind kamu sudah benar.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="h-12 bg-red-400 rounded-lg"></div>
          <div className="h-12 bg-yellow-400 rounded-lg"></div>
          <div className="h-12 bg-green-400 rounded-lg"></div>
        </div>

        <button
          type="button"
          className="w-full bg-purple-600 hover:bg-purple-700 active:scale-95 transition-all text-white font-medium py-2.5 rounded-lg"
        >
          Coba Hover / Klik Tombol Ini
        </button>

        <p className="text-xs text-center text-gray-400 sm:text-purple-500">
          Teks ini akan berubah warna jadi ungu di layar ≥ 640px (cek fitur responsive)
        </p>
      </div>
    </div>
  )
}

export default App
