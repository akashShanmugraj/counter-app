import { useState, useEffect, useRef } from 'react'
import confetti from 'canvas-confetti'

function App() {
  const [limit, setLimit] = useState<number | null>(null)
  const [count, setCount] = useState(0)
  const [inputValue, setInputValue] = useState('')
  const [error, setError] = useState('')
  const confettiTriggered = useRef(false)

  // Trigger confetti when count reaches limit
  useEffect(() => {
    if (limit !== null && count === limit && !confettiTriggered.current) {
      confettiTriggered.current = true
      
      // Create a colorful confetti burst
      const duration = 3000
      const animationEnd = Date.now() + duration
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 }

      function randomInRange(min: number, max: number) {
        return Math.random() * (max - min) + min
      }

      const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now()

        if (timeLeft <= 0) {
          return clearInterval(interval)
        }

        const particleCount = 50 * (timeLeft / duration)
        
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.9), y: Math.random() - 0.2 }
        })
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.9), y: Math.random() - 0.2 }
        })
      }, 250)
    }
  }, [count, limit])

  // Reset confetti trigger when limit changes or resets
  useEffect(() => {
    if (limit === null || count < limit) {
      confettiTriggered.current = false
    }
  }, [limit, count])

  const handleStart = () => {
    const parsed = parseInt(inputValue, 10)
    if (isNaN(parsed) || parsed <= 0) {
      setError('Please enter a valid positive number')
      return
    }
    setLimit(parsed)
    setCount(0)
    setError('')
  }

  const handleReset = () => {
    setLimit(null)
    setCount(0)
    setInputValue('')
    setError('')
  }

  const increment = () => {
    if (limit !== null && count < limit) {
      setCount(c => c + 1)
    }
  }

  const decrement = () => {
    if (limit !== null && count > 0) {
      setCount(c => c - 1)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-100 p-4">
      <div className="w-full max-w-md bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8">
        <h1 className="text-4xl font-black mb-8 text-center uppercase tracking-tighter">
          Counter App
        </h1>

        {/* Input Section */}
        <div className="mb-8">
          <label className="block font-bold text-lg mb-2">number limit:</label>
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={limit !== null}
            className="w-full border-4 border-black p-3 text-xl font-bold focus:outline-none focus:bg-yellow-50 disabled:bg-gray-100 disabled:text-gray-400"
            placeholder="Enter limit..."
          />
          {error && <p className="text-red-600 font-bold mt-2 text-sm">{error}</p>}
        </div>

        {/* Control Buttons (Start/Reset) */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={handleStart}
            disabled={limit !== null}
            className="flex-1 bg-green-400 border-4 border-black p-3 font-bold text-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          >
            start
          </button>
          <button
            onClick={handleReset}
            className="flex-1 bg-red-400 border-4 border-black p-3 font-bold text-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all"
          >
            reset
          </button>
        </div>

        {/* Counter Display and Controls */}
        <div className="flex items-center justify-between gap-4">
          <button
            onClick={decrement}
            disabled={limit === null || count === 0}
            className="w-16 h-16 flex items-center justify-center bg-blue-400 border-4 border-black text-4xl font-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          >
            -
          </button>

          <div className="text-center">
            <div className="text-5xl font-black">
              {count}
              <span className="text-3xl text-gray-500 mx-1">/</span>
              <span className="text-3xl text-gray-500">
                {limit === null ? 'n' : limit}
              </span>
            </div>
          </div>

          <button
            onClick={increment}
            disabled={limit === null || count >= limit}
            className="w-16 h-16 flex items-center justify-center bg-blue-400 border-4 border-black text-4xl font-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          >
            +
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
