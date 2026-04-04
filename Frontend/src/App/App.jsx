import React, { useEffect, useState } from 'react'
import { RouterProvider } from 'react-router-dom'
import { router } from "./App.routes.jsx"
import { UseAuth } from "../features/Auth/hooks/useAuth.js"

const App = () => {

  const auth = UseAuth()
  const [isInitializing, setIsInitializing] = useState(true)

  useEffect(() => { 
    auth.handleGetMe().finally(() => {
      setIsInitializing(false)
    })
  }, [])

  if (isInitializing) {
    return <div className="min-h-screen bg-neutral-950 flex items-center justify-center text-white">Loading application...</div>
  }

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
