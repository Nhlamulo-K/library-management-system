import { useEffect, useState } from "react";

type Booking = {
    id: number
    startTime: string
    endTime: string
    status: string
    space: {
        name: string
        capacity: number
    }
    user: {
        id: number
        username: string
        role: string
    }
}

function AllBookings() {
    const [bookings, setBookings] = useState<Booking[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [updatingId, setUpdatingId] = useState<number | null>(null)
    const [actionError, setActionError] = useState('')

    useEffect(() => {
        async function fetchBookings() {
            try {
                const token = localStorage.getItem('token')

                const response = await fetch(
                    `${import.meta.env.VITE_API_URL}/bookings`,
                    {headers: {Authorization: `Bearer ${token}`}}
                )

                if (!response.ok) {throw new Error('Could not fetch bookings')}

                const data: Booking[] = await response.json()
                setBookings(data)
            }
            catch {setError('Could not load bookings')}
            finally {setLoading(false)}
        }
        fetchBookings()
    }, [])

    async function handleStatusUpdate(id: number, status: string) {
        try {
            setUpdatingId(id)
            setActionError('')

            const token = localStorage.getItem('token')

            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/bookings/${id}`,
                {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({status})
                }
            )
            if (!response.ok) {
                const data = await response.json()
                throw new Error(data.message || 'Could not update booking')}

            const updatedBooking = await response.json()

            setBookings(previous =>
                previous.map(booking =>
                    booking.id === id 
                        ? {...booking, ...updatedBooking}
                        : booking
                )
            )
        }
        catch (err) {setActionError(err instanceof Error ? err.message : 'Could not update the booking. Please try again.')}
        finally {setUpdatingId(null)}
    }
    if (loading) {
        return (
            <div className="min-h-screen bg-[#171923] px-6 py-12 text-center text-gray-400">
                Loading bookings...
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
                        All Bookings
                    </h1>
                    <p className="mt-2 text-gray-400">
                        View and manage bookings from all users.
                    </p>
                </div>

                {actionError && (
                    <p className="mb-6 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
                        {actionError}
                    </p>
                )}

                {bookings.length === 0 ? (
                    <div className="rounded-xl border border-white/10 bg-[#1e2030] p-8 text-center text-gray-400">
                        There are no bookings yet.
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

                                    <span className="shrink-0 rounded-full bg-purple-500/15 px-3 py-1 text-xs font-semibold text-purple-400">
                                        {booking.status}
                                    </span>
                                </div>

                                <div className="space-y-3 border-t border-white/10 pt-4 text-sm">
                                    <p className="text-gray-300">
                                        Booked by: <span className="font-semibold text-purple-400">{booking.user.username}</span>
                                    </p>

                                    <p className="text-gray-300">
                                        Role: {booking.user.role}
                                    </p>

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

                                {booking.status === 'PENDING' && (
                                    <div className="mt-5 flex gap-3">
                                        <button
                                            onClick={() => handleStatusUpdate(booking.id, 'CONFIRMED')}
                                            disabled={updatingId === booking.id}
                                            className="flex-1 rounded-lg bg-green-600 px-3 py-2 text-sm font-semibold text-white hover:bg-green-500 disabled:opacity-50"
                                        >
                                            Confirm
                                        </button>

                                        <button
                                            onClick={() => handleStatusUpdate(booking.id, 'REJECTED')}
                                            disabled={updatingId === booking.id}
                                            className="flex-1 rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-50"
                                        >
                                            Reject
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default AllBookings