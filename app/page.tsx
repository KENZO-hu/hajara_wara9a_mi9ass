"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

type Choice = "rock" | "paper" | "scissors" | null
type GameResult = "win" | "lose" | "tie" | null

const choices = ["rock", "paper", "scissors"] as const

const getChoiceIcon = (choice: Choice) => {
  switch (choice) {
    case "rock":
      return (
        <div className="relative w-20 h-20 mx-auto">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-purple-500 to-blue-600 rounded-2xl shadow-2xl shadow-blue-500/50 animate-pulse-glow" />
          <div className="relative w-full h-full bg-gradient-to-br from-blue-300 to-blue-700 rounded-2xl flex items-center justify-center border border-blue-300/30 backdrop-blur-sm">
            <div className="w-12 h-12 bg-gradient-to-br from-slate-300 to-slate-600 rounded-full shadow-inner" />
          </div>
        </div>
      )
    case "paper":
      return (
        <div className="relative w-20 h-20 mx-auto">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-400 via-pink-500 to-purple-600 rounded-2xl shadow-2xl shadow-purple-500/50 animate-pulse-glow" />
          <div className="relative w-full h-full bg-gradient-to-br from-purple-300 to-purple-700 rounded-2xl flex items-center justify-center border border-purple-300/30 backdrop-blur-sm">
            <div className="w-14 h-10 bg-gradient-to-br from-white to-gray-200 rounded-sm shadow-lg transform rotate-12" />
          </div>
        </div>
      )
    case "scissors":
      return (
        <div className="relative w-20 h-20 mx-auto">
          <div className="absolute inset-0 bg-gradient-to-br from-pink-400 via-rose-500 to-pink-600 rounded-2xl shadow-2xl shadow-pink-500/50 animate-pulse-glow" />
          <div className="relative w-full h-full bg-gradient-to-br from-pink-300 to-pink-700 rounded-2xl flex items-center justify-center border border-pink-300/30 backdrop-blur-sm">
            <div className="relative">
              <div className="w-1 h-12 bg-gradient-to-b from-gray-300 to-gray-600 rounded-full transform -rotate-12" />
              <div className="w-1 h-12 bg-gradient-to-b from-gray-300 to-gray-600 rounded-full transform rotate-12 absolute top-0 left-2" />
            </div>
          </div>
        </div>
      )
    default:
      return null
  }
}

const getWinner = (player: Choice, computer: Choice): GameResult => {
  if (!player || !computer) return null
  if (player === computer) return "tie"
  if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    return "win"
  }
  return "lose"
}

export default function RockPaperScissors() {
  const [playerChoice, setPlayerChoice] = useState<Choice>(null)
  const [computerChoice, setComputerChoice] = useState<Choice>(null)
  const [result, setResult] = useState<GameResult>(null)
  const [score, setScore] = useState({ player: 0, computer: 0 })
  const [isPlaying, setIsPlaying] = useState(false)

  const playGame = (choice: Choice) => {
    if (isPlaying) return

    setIsPlaying(true)
    setPlayerChoice(choice)
    setResult(null)

    // Animate computer choice selection
    let counter = 0
    const interval = setInterval(() => {
      setComputerChoice(choices[counter % 3])
      counter++
    }, 100)

    setTimeout(() => {
      clearInterval(interval)
      const computerFinalChoice = choices[Math.floor(Math.random() * 3)]
      setComputerChoice(computerFinalChoice)

      const gameResult = getWinner(choice, computerFinalChoice)
      setResult(gameResult)

      if (gameResult === "win") {
        setScore((prev) => ({ ...prev, player: prev.player + 1 }))
      } else if (gameResult === "lose") {
        setScore((prev) => ({ ...prev, computer: prev.computer + 1 }))
      }

      setIsPlaying(false)
    }, 1500)
  }

  const resetGame = () => {
    setPlayerChoice(null)
    setComputerChoice(null)
    setResult(null)
    setScore({ player: 0, computer: 0 })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4 text-balance">
            Rock Paper Scissors
          </h1>
          <p className="text-xl text-gray-300 font-light">Hajara Wara9a Mi9ass</p>
        </div>

        {/* Score Board */}
        <Card className="bg-black/20 backdrop-blur-xl border border-white/10 mb-8 p-6">
          <div className="flex justify-between items-center">
            <div className="text-center">
              <p className="text-blue-400 text-lg font-semibold">You</p>
              <p className="text-4xl font-bold text-white">{score.player}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-400 text-sm">SCORE</p>
              <Button
                onClick={resetGame}
                variant="outline"
                className="mt-2 bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                Reset
              </Button>
            </div>
            <div className="text-center">
              <p className="text-pink-400 text-lg font-semibold">Computer</p>
              <p className="text-4xl font-bold text-white">{score.computer}</p>
            </div>
          </div>
        </Card>

        {/* Game Area */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Player Side */}
          <Card className="bg-black/20 backdrop-blur-xl border border-white/10 p-8 text-center">
            <h3 className="text-xl font-semibold text-blue-400 mb-6">Your Choice</h3>
            <div className="h-24 flex items-center justify-center">{playerChoice && getChoiceIcon(playerChoice)}</div>
          </Card>

          {/* VS Section */}
          <div className="flex items-center justify-center">
            <div className="text-center">
              {result && (
                <div className="mb-4">
                  <p
                    className={`text-2xl font-bold ${
                      result === "win" ? "text-green-400" : result === "lose" ? "text-red-400" : "text-yellow-400"
                    }`}
                  >
                    {result === "win" ? "You Win!" : result === "lose" ? "You Lose!" : "It's a Tie!"}
                  </p>
                </div>
              )}
              <div className="text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                VS
              </div>
            </div>
          </div>

          {/* Computer Side */}
          <Card className="bg-black/20 backdrop-blur-xl border border-white/10 p-8 text-center">
            <h3 className="text-xl font-semibold text-pink-400 mb-6">Computer Choice</h3>
            <div className="h-24 flex items-center justify-center">
              {computerChoice && getChoiceIcon(computerChoice)}
            </div>
          </Card>
        </div>

        {/* Choice Buttons */}
        <div className="grid grid-cols-3 gap-6">
          {choices.map((choice) => (
            <Button
              key={choice}
              onClick={() => playGame(choice)}
              disabled={isPlaying}
              className="h-32 bg-black/20 backdrop-blur-xl border border-white/10 hover:bg-white/10 hover:scale-105 transition-all duration-300 disabled:opacity-50"
            >
              <div className="flex flex-col items-center gap-3">
                {getChoiceIcon(choice)}
                <span className="text-white font-semibold capitalize text-lg">{choice}</span>
              </div>
            </Button>
          ))}
        </div>

        {/* Instructions */}
        <div className="text-center mt-8">
          <p className="text-gray-400 text-sm">Click on your choice to play against the computer</p>
        </div>
      </div>
    </div>
  )
}
