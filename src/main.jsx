import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const tempObjects = [
  {
    id: "1",
    title: "Bounce House",
    artist: "Gelli Haha",
    album: "Switcheroo"
  },
  {
    id: "2",
    title: "Spit",
    artist: "Gelli Haha",
    album: "Switcheroo"
  },
  {
    id: "3",
    title: "Neptune",
    artist: "Gelli Haha",
    album: "Switcheroo"
  }
]

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App tracks={tempObjects} />
  </StrictMode>,
)
