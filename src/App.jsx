import { HashRouter, Route, Routes } from 'react-router'
import InputPage from './pages/InputPage'
import ResultPage from './pages/ResultPage'
import './App.css'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<InputPage />} />
        <Route path="/result" element={<ResultPage />} />
      </Routes>
    </HashRouter>
  )
}
