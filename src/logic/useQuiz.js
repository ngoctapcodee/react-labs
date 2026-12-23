import { useState } from 'react'
import { QUESTIONS } from '../data/questions'

export function useQuiz() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [results, setResults] = useState([])

  const totalQuestions = QUESTIONS.length
  const isFinished = currentIndex >= totalQuestions
  const currentQuestion = isFinished ? null : QUESTIONS[currentIndex]
  const score = results.filter(Boolean).length

  const answerQuestion = (userChoice) => {
    if (isFinished) return
    const isCorrect = userChoice === currentQuestion.answer
    setResults((prev) => [...prev, isCorrect])
    setCurrentIndex((prev) => prev + 1)
  }

  const restartQuiz = () => {
    setCurrentIndex(0)
    setResults([])
  }

  return {
    currentQuestion,
    currentIndex,
    totalQuestions,
    results,
    score,
    isFinished,
    answerQuestion,
    restartQuiz,
  }
}
