import { useState, type FormEvent } from "react"
import { Link, useNavigate } from "react-router-dom"

function LibrarianRegisterPage() {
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
                `${import.meta.env.VITE_API_URL}/auth/librarian-register`,
                {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({username, password})
                }
            )
            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message || 'Registration failed')
            }

            navigate('/login')
        }
        catch (error) {
            setError(error instanceof Error ? error.message : 'Something went wrong')
        }
        finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-[#171923] px-4 py-10">
            <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#1e2030] p-8 shadow-xl">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-white">
                        Librarian <span className="text-purple-400">Registration</span>
                    </h1>
                    <p className="mt-2 text-sm text-gray-400">
                        Create your librarian account
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-300">
                            Username
                        </label>
                        <input
                            type="text"
                            value={username}
                            onChange={(event) => setUsername(event.target.value)}
                            required
                            className="w-full rounded-lg border border-white/10 bg-[#171923] px-4 py-3 text-white outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                            placeholder="Enter your username"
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
                            required
                            minLength={8}
                            className="w-full rounded-lg border border-white/10 bg-[#171923] px-4 py-3 text-white outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                            placeholder="Enter your password"
                        />
                    </div>

                    {error && (
                        <p className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-purple-600 px-4 py-3 font-semibold text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading ? 'Registering...' : 'Register as Librarian'}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-400">
                    Want to register as a user?{' '}
                    <Link to="/register" className="font-medium text-purple-400 hover:text-purple-300">
                        Patron Registration
                    </Link>
                </p>

                <p className="mt-3 text-center text-sm text-gray-400">
                    Already have an account?{' '}
                    <Link to="/login" className="font-medium text-purple-400 hover:text-purple-300">
                        Login here
                    </Link>
                </p>
            </div>
        </div>
    )
}

export default LibrarianRegisterPage