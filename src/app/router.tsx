import { createBrowserRouter, Navigate } from 'react-router'
import { Portfolio } from '@/features/portfolio/Portfolio'

// Retain shareable work URLs and the template's mounted-home detail model.
export const router = createBrowserRouter([
  { path: '/', element: <Portfolio />, children: [{ index: true }, { path: 'work/:chapter' }] },
  ...['work', 'services', 'about', 'contact', 'stack'].map(section => ({ path: `/${section}`, element: <Navigate to={`/#${section}`} replace /> })),
  { path: '*', element: <Portfolio notFound /> },
])
