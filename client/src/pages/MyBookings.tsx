import { useEffect, useState } from "react"

type Booking = {
    id: number
    startTime: string
    endTime: string
    status: string
    space: {
        name: string
        capacity: number
    }
}

function MyBookings() {
    const [bookings, setBookings] = useState<Booking[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [message, setMessage] = useState('')
    const [cancelError, setCancelError] = useState('')

    useEffect(() => {
        async function fetchBookings() {
            try {
                const token = localStorage.getItem('token')

                const response = await fetch(
                    `${import.meta.env.VITE_API_URL}/bookings/my`,
                    {
                        headers: {Authorization: `Bearer ${token}`}
                    }
                )
                if (!response.ok) {
                    throw new Error('Could not fetch bookings')
                }

                const data: Booking[] = await response.json()
                setBookings(data)
            }
            catch (err) {
                setError('Could not load your bookings')
            }
            finally {setLoading(false)}
        }
        fetchBookings()
    }, [])

    async function handleCancel(id: number) {
        const token = localStorage.getItem('token')

        if (!token) {
            setCancelError('Please log in to cancel a booking')
            return
        }
        setCancelError('')
        setMessage('')

        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/bookings/${id}/cancel`,
                {
                    method: 'PATCH',
                    headers: {Authorization: `Bearer ${token}`},
                }
            )
            if (!response.ok) {
                const data = await response.json()
                throw new Error(data.message || 'Could not cancel booking')
            }

            setMessage('Booking cancelled successfully!')

            setBookings((currentBookings) =>
                currentBookings.map((booking) =>
                    booking.id === id ? {...booking, status: 'CANCELLED'} : booking
                )
            )
        }
        catch (err) {
            setCancelError(
                err instanceof Error ? err.message : 'Something went wrong'
            )
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-[#171923] px-6 py-12 text-center text-gray-400">
                Loading your bookings...
            </div>
        )
    }

    if (error) {
        return (
            <div className="min-h-screen bg-[#171923] px-6 py-12 text-center text-red-400">
                {error}
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#171923] px-6 py-12">
            <div className="mx-auto max-w-7xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white">
                        My Bookings
                    </h1>
                    <p className="mt-2 text-gray-400">
                        View and manage your space bookings.
                    </p>
                </div>

                {message && (
                    <p className="mb-6 rounded-lg border border-green-500/20 bg-green-500/10 p-4 text-sm text-green-400">
                        {message}
                    </p>
                )}

                {cancelError && (
                    <p className="mb-6 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
                        {cancelError}
                    </p>
                )}

                {bookings.length === 0 ? (
                    <div className="rounded-xl border border-white/10 bg-[#1e2030] p-8 text-center text-gray-400">
                        You have no bookings yet.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {bookings.map((booking) => (
                            <div
                                key={booking.id}
                                className="rounded-xl border border-white/10 bg-[#1e2030] p-6 shadow-lg transition hover:border-purple-500/40"
                            >
                                <div className="mb-5 flex items-start justify-between gap-3">
                                    <div>
                                        <h3 className="text-xl font-semibold text-white">
                                            {booking.space.name}
                                        </h3>
                                        <p className="mt-1 text-sm text-gray-400">
                                            Capacity: {booking.space.capacity} people
                                        </p>
                                    </div>

                                    <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                                        booking.status === 'CANCELLED'
                                            ? 'bg-red-500/15 text-red-400'
                                            : 'bg-purple-500/15 text-purple-400'
                                    }`}>
                                        {booking.status}
                                    </span>
                                </div>

                                <div className="space-y-3 border-t border-white/10 pt-4 text-sm">
                                    <div className="flex justify-between gap-4">
                                        <span className="text-gray-400">Date</span>
                                        <span className="text-gray-200">
                                            {new Date(booking.startTime).toLocaleDateString()}
                                        </span>
                                    </div>

                                    <div className="flex justify-between gap-4">
                                        <span className="text-gray-400">Start Time</span>
                                        <span className="text-gray-200">
                                            {new Date(booking.startTime).toLocaleTimeString([], {
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </span>
                                    </div>

                                    <div className="flex justify-between gap-4">
                                        <span className="text-gray-400">End Time</span>
                                        <span className="text-gray-200">
                                            {new Date(booking.endTime).toLocaleTimeString([], {
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </span>
                                    </div>
                                </div>

                                {booking.status !== 'CANCELLED' && (
                                    <button
                                        onClick={() => handleCancel(booking.id)}
                                        className="mt-6 w-full rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 font-medium text-red-400 transition hover:bg-red-500 hover:text-white"
                                    >
                                        Cancel Booking
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default MyBookings