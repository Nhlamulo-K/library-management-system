import { useState, type FormEvent } from "react"
import { Link, useNavigate } from "react-router-dom"

function LoginPage() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        setLoading(true)
        setError('')

        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/auth/login`,
                {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({username, password})
                }
            )
            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message || 'Login failed')
            }

            localStorage.setItem('token', data.access_token)
            localStorage.setItem('role', data.role)
            
            navigate('/')
        }
        catch (error) {
            setError(error instanceof Error ? error.message : 'Something went wrong')
        }
        finally {
            setLoading(false)
        }
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#171923] px-4 py-12 text-gray-100">

            <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#202333] p-8 shadow-2xl">

                <div className="mb-8 text-center">
                    <h1 className="mb-3 text-3xl font-bold text-white">
                        Welcome <span className="text-purple-400">Back</span>
                    </h1>

                    <p className="text-sm text-gray-400">
                        Log in to access your library account.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-300">
                            Username
                        </label>

                        <input
                            type="text"
                            value={username}
                            onChange={(event) => setUsername(event.target.value)}
                            placeholder="Enter your username"
                            required
                            className="w-full rounded-lg border border-white/10 bg-[#171923] px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-300">
                            Password
                        </label>

                        <input
                            type="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="Enter your password"
                            required
                            className="w-full rounded-lg border border-white/10 bg-[#171923] px-4 py-3 text-white placeholder-gray-500 outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-purple-600 px-4 py-3 font-semibold text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>

                    {error && (
                        <p className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-center text-sm text-red-400">
                            {error}
                        </p>
                    )}
                </form>

                <p className="mt-8 text-center text-sm text-gray-400">
                    Don't have an account?{' '}
                    <Link
                        to="/register"
                        className="font-semibold text-purple-400 hover:text-purple-300"
                    >
                        Register here
                    </Link>
                </p>

            </div>
        </main>
    )
}

export default LoginPage