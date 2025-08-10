import { useState } from 'react'
import './index.css'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import MenuPage from './pages/MenuPage.jsx'
import GalleryPage from './pages/GalleryPage.jsx'
import QRPage from './components/QRPage.jsx'

export default function App(){
  const [tab, setTab] = useState('Menu')
  return (
    <div>
      <Header tab={tab} setTab={setTab}/>
      <Hero/>
      {tab==='Menu' && <MenuPage/>}
      {tab==='Gallery' && <GalleryPage/>}
      {tab==='QR' && <QRPage/>}
      <footer className="footer">© {new Date().getFullYear()} Harmony Kitchen — Bonn</footer>
    </div>
  )
}
