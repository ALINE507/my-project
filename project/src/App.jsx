import { useState } from 'react'
import Garden from './components/Garden'
import LoginForm from './components/LoginForm'
import SignupForm from './components/SignupForm'
import './App.css'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showSignup, setShowSignup] = useState(false)

  const handleLogin = () => {
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
  }

  const toggleSignup = () => {
    setShowSignup(true)
  }

  const toggleLogin = () => {
    setShowSignup(false)
  }

  return (
    <div className="App">
      {isLoggedIn ? (
        <Garden onLogout={handleLogout} />
      ) : showSignup ? (
        <SignupForm onToggleLogin={toggleLogin} />
      ) : (
        <LoginForm onLogin={handleLogin} onToggleSignup={toggleSignup} />
      )}
    </div>
  )
}

export default App
