import { useState } from 'react'
import HomePage from './pages/HomePage.jsx'
import QuestionnairePage from './pages/QuestionnairePage.jsx'
import ResultPage from './pages/ResultPage.jsx'

export default function App() {
  const [page, setPage] = useState('home')
  const [answers, setAnswers] = useState({})

  const handleStart = () => setPage('questionnaire')

  const handleComplete = (allAnswers) => {
    setAnswers(allAnswers)
    setPage('result')
  }

  const handleReset = () => {
    setAnswers({})
    setPage('home')
  }

  return (
    <div className="app">
      {page === 'home' && <HomePage onStart={handleStart} />}
      {page === 'questionnaire' && (
        <QuestionnairePage onComplete={handleComplete} onBack={() => setPage('home')} />
      )}
      {page === 'result' && (
        <ResultPage answers={answers} onReset={handleReset} />
      )}
    </div>
  )
}
