import { useState } from 'react'

function App() {
  const [limit, setLimit] = useState<number | null>(null)
  const [count, setCount] = useState(0)
  const [inputValue, setInputValue] = useState('')
  const [error, setError] = useState('')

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
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <div className="w-full max-w-md bg-white border border-gray-300 p-8">
        <h1 className="text-3xl font-normal mb-8 text-center text-gray-900">
          Counter App
        </h1>

        {/* Input Section */}
        <div className="mb-8">
          <label className="block text-sm font-normal mb-2 text-gray-700">
            number limit:
          </label>
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={limit !== null}
            className="w-full border border-gray-400 bg-white p-3 text-base font-normal text-gray-900 focus:outline-none focus:border-gray-600 disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed"
            placeholder="Enter limit..."
          />
          {error && <p className="text-red-600 font-normal mt-2 text-sm">{error}</p>}
        </div>

        {/* Control Buttons (Start/Reset) */}
        <div className="flex gap-3 mb-8">
          <button
            onClick={handleStart}
            disabled={limit !== null}
            className="flex-1 border border-gray-400 bg-gray-200 p-3 text-base font-normal text-gray-900 hover:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed"
          >
            start
          </button>
          <button
            onClick={handleReset}
            className="flex-1 border border-gray-400 bg-gray-200 p-3 text-base font-normal text-gray-900 hover:bg-gray-300"
          >
            reset
          </button>
        </div>

        {/* Counter Display and Controls */}
        <div className="flex items-center justify-between gap-4">
          <button
            onClick={decrement}
            disabled={limit === null || count === 0}
            className="w-14 h-14 flex items-center justify-center border border-gray-400 bg-gray-200 text-2xl font-normal text-gray-900 hover:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed"
          >
            -
          </button>

          <div className="text-center px-6 py-3 bg-gray-50 border border-gray-300">
            <div className="text-4xl font-normal text-gray-900">
              {count}
              <span className="text-2xl mx-1 text-gray-600">/</span>
              <span className="text-2xl text-gray-600">
                {limit === null ? 'n' : limit}
              </span>
            </div>
          </div>

          <button
            onClick={increment}
            disabled={limit === null || count >= limit}
            className="w-14 h-14 flex items-center justify-center border border-gray-400 bg-gray-200 text-2xl font-normal text-gray-900 hover:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed"
          >
            +
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
