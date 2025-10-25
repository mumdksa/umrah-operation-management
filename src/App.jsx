import { useState } from 'react'
import HomePage from './components/HomePage'
import OperationOrderWizard from './components/OperationOrderWizard'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('home')

  const handleNavigateToOperationOrder = () => {
    setCurrentView('operation-order')
  }

  const handleBackToHome = () => {
    setCurrentView('home')
  }

  return (
    <div className="App">
      {currentView === 'home' && (
        <HomePage onNavigateToOperationOrder={handleNavigateToOperationOrder} />
      )}
      {currentView === 'operation-order' && (
        <OperationOrderWizard onBackToHome={handleBackToHome} />
      )}
    </div>
  )
}

export default App
