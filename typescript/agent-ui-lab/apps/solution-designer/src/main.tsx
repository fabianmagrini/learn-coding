import React from 'react'
import { createRoot } from 'react-dom/client'
import { SolutionDesigner } from '@agent-ui/ui'
import '@agent-ui/ui/styles.css'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <SolutionDesigner />
  </React.StrictMode>,
)
