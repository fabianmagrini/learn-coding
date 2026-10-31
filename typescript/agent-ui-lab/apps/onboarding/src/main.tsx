import React from 'react'
import { createRoot } from 'react-dom/client'
import { onboardingDemo, OperationsDemo } from '@agent-ui/ui'
import '@agent-ui/ui/styles.css'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <OperationsDemo demo={onboardingDemo} />
  </React.StrictMode>,
)
