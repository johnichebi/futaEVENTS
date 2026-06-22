import { useState } from 'react'

function Login({ onLogin, onBack }) {
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!pin) {
      setError('Please enter a PIN')
      return
    }
    onLogin(pin)
    if (pin !== '1234') {
      setError('Invalid PIN')
      setPin('')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-dark-bg dark:to-dark-surface flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-white dark:bg-dark-surface rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-primary mb-2 text-center">Creator Mode</h1>
          <p className="text-gray-600 dark:text-gray-400 text-center mb-6">Enter your PIN to access creator features</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2">PIN</label>
              <input
                type="password"
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value)
                  setError('')
                }}
                placeholder="Enter PIN"
                className="w-full px-4 py-3 border dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary text-center text-2xl tracking-widest"
              />
              {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
              <p className="text-gray-600 dark:text-gray-400 text-xs mt-2">Default PIN: 1234</p>
            </div>

            <button type="submit" className="btn-primary w-full">
              Enter Creator Mode
            </button>
          </form>

          <button
            onClick={onBack}
            className="btn-secondary w-full mt-4"
          >
            Back to Events
          </button>
        </div>
      </div>
    </div>
  )
}

export default Login
