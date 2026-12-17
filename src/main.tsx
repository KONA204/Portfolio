import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App'
import Home from './pages/Home'
import { NotFound } from './pages/NotFound'
import { ProjectDetails } from './pages/ProjectDetails'
import { watchProjectCovers } from './components/projectCoverTransition'
import '@fontsource-variable/inter'
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import './index.css'

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'projects/:slug', element: <ProjectDetails /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

const unwatchProjectCovers = watchProjectCovers(router)
import.meta.hot?.dispose(unwatchProjectCovers)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
