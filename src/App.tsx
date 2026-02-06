function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700">
      <div className="bg-white rounded-2xl shadow-2xl p-10 max-w-sm w-full text-center">
        <h1 className="text-3xl font-extrabold text-gray-800 mb-4">
          Tailwind is Working 🎉
        </h1>

        <p className="text-gray-600 mb-6">
          If you see colors, spacing, and smooth hover effects,
          Tailwind CSS is successfully installed.
        </p>

        <button className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition duration-300">
          Test Button
        </button>
      </div>
    </div>
  )
}

export default App
