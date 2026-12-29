import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/fraunces/600.css'
import '@fontsource/fraunces/700.css'
import '@fontsource-variable/manrope'
import './index.css'
import App from './App'
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>)
