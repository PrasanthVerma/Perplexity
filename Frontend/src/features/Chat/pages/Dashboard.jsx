import React, { useEffect } from 'react'
import { useChat } from '../hooks/useChat.js'


const Dashboard = () => {

  const chat = useChat()

  useEffect(() => {
    chat.initializeSocketConnection()
  }, [])
  return (
    <div>
      <h1>Dashboard</h1>
    </div>
  )
}

export default Dashboard
