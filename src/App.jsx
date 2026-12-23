import diamondImg from './assets/diamond.svg'
import './App.css'

export default function App() {
  return (
    <div className="app-shell">
      <header className="title-bar">
        <h1 className="title-text">I Am Rich</h1>
      </header>

      <main className="diamond-stage">
        <div className="diamond-wrapper">
          <img
            src={diamondImg}
            alt="Faceted blue diamond"
            className="diamond-image"
          />
        </div>
      </main>
    </div>
  )
}
