import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from './pages/dashboard'
import TestRunner from './pages/test-runner'
import Landing from './LP'
import './styles/globals.css'

// Mock authentication hook
const useAuth = () => {
  // In a real app, this would check actual authentication state
  return { isAuthenticated: true, user: { name: 'Admin User', email: 'admin@company.com' } }
}

function App() {
  const { isAuthenticated } = useAuth()

  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Landing page */}
          <Route path="/" element={<Landing />} />
          
          {/* Protected routes */}
          <Route 
            path="/dashboard" 
            element={isAuthenticated ? <Dashboard /> : <Navigate to="/" replace />} 
          />
          <Route 
            path="/test-runner" 
            element={isAuthenticated ? <TestRunner /> : <Navigate to="/" replace />} 
          />
          <Route 
            path="/results" 
            element={isAuthenticated ? <ResultsPage /> : <Navigate to="/" replace />} 
          />
          <Route 
            path="/data-sources" 
            element={isAuthenticated ? <DataSourcesPage /> : <Navigate to="/" replace />} 
          />
          <Route 
            path="/projects" 
            element={isAuthenticated ? <ProjectsPage /> : <Navigate to="/" replace />} 
          />
          <Route 
            path="/guardrails" 
            element={isAuthenticated ? <GuardrailsPage /> : <Navigate to="/" replace />} 
          />
          <Route 
            path="/analytics" 
            element={isAuthenticated ? <AnalyticsPage /> : <Navigate to="/" replace />} 
          />
          <Route 
            path="/settings" 
            element={isAuthenticated ? <SettingsPage /> : <Navigate to="/" replace />} 
          />
          
          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  )
}

// Placeholder components for additional pages
function ResultsPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Test Results</h1>
        <p className="text-gray-600">Detailed test results and history coming soon...</p>
      </div>
    </div>
  )
}

function DataSourcesPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Data Sources</h1>
        <p className="text-gray-600">Data source management coming soon...</p>
      </div>
    </div>
  )
}

function ProjectsPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Projects</h1>
        <p className="text-gray-600">Project management coming soon...</p>
      </div>
    </div>
  )
}

function GuardrailsPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Guardrails Configuration</h1>
        <p className="text-gray-600">Guardrails configuration coming soon...</p>
      </div>
    </div>
  )
}

function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Analytics</h1>
        <p className="text-gray-600">Advanced analytics coming soon...</p>
      </div>
    </div>
  )
}

function SettingsPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Settings</h1>
        <p className="text-gray-600">Application settings coming soon...</p>
      </div>
    </div>
  )
}

export default App