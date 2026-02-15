import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)
  const deployTime = new Date().toLocaleString()

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center p-6">
      <div className="max-w-lg w-full">
        {/* Main Card */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-10 text-center shadow-2xl">
          {/* Animated Emoji */}
          <div className="text-7xl mb-6 animate-bounce">🚀</div>

          {/* Title */}
          <h1 className="text-4xl font-bold text-white mb-3">
            Deploy Test
          </h1>
          <p className="text-purple-300 text-lg mb-8">
            Successfully deployed by <span className="font-semibold text-purple-200">Claw</span> 🤖
          </p>

          {/* Status Badges */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <span className="px-4 py-2 bg-green-500/20 text-green-300 rounded-full text-sm font-medium border border-green-500/30">
              ✅ GitHub
            </span>
            <span className="px-4 py-2 bg-blue-500/20 text-blue-300 rounded-full text-sm font-medium border border-blue-500/30">
              ▲ Vercel
            </span>
            <span className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full text-sm font-medium border border-purple-500/30">
              ⚡ Vite + React
            </span>
          </div>

          {/* Interactive Counter */}
          <div className="bg-white/5 rounded-2xl p-6 mb-6 border border-white/10">
            <p className="text-gray-400 text-sm mb-3">Interactive test — it works!</p>
            <div className="text-5xl font-bold text-white mb-4">{count}</div>
            <button
              onClick={() => setCount(c => c + 1)}
              className="px-8 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-semibold transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer shadow-lg shadow-purple-500/25"
            >
              Click me!
            </button>
          </div>

          {/* Footer */}
          <p className="text-gray-500 text-xs">
            Built with React 19 + Tailwind CSS v4
          </p>
        </div>
      </div>
    </div>
  )
}
