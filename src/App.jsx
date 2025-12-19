import { useState } from 'react'
import CircularCarousel from './components/CircularCarousel'
import DiseaseDetail from './components/DiseaseDetail'

function App() {
  const [selectedDisease, setSelectedDisease] = useState(null)

  const handleDiseaseClick = (disease) => {
    setSelectedDisease(disease)
  }

  const handleBack = () => {
    setSelectedDisease(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-green via-medium-green to-dark-green">
      {!selectedDisease ? (
        <CircularCarousel 
          onSelect={handleDiseaseClick}
        />
      ) : (
        <DiseaseDetail 
          disease={selectedDisease} 
          onBack={handleBack}
        />
      )}
    </div>
  )
}

export default App
