import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'src/index.css'
import App from 'src/App.tsx'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <App />
  </BrowserRouter>
)
