import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import MovieSearchApp from './MovieSearchApp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MovieSearchApp />
  </StrictMode>,
)
