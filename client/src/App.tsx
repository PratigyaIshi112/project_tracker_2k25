import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useAuth } from './context/AuthContext.tsx'
import { Login } from './components/Login.tsx'
import { Signup } from './components/Signup.tsx'
import { ProjectList } from './components/ProjectList.tsx'
import { CreateProject } from './components/CreateProject.tsx'
import { EditProject } from './components/EditProject.tsx'
import { Header } from './components/Header.tsx'
import './App.css'

function AppContent() {
  const { user, isLoading } = useAuth()
  const [isLoginMode, setIsLoginMode] = useState(true)

  if (isLoading) {
    return <div className="loading-container">Loading...</div>
  }

  if (!user) {
    return isLoginMode ? (
      <Login onSwitchToSignup={() => setIsLoginMode(false)} />
    ) : (
      <Signup onSwitchToLogin={() => setIsLoginMode(true)} />
    )
  }

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<ProjectList />} />
        <Route path="/projects/new" element={<CreateProject />} />
        <Route path="/projects/:id/edit" element={<EditProject />} />
      </Routes>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App
