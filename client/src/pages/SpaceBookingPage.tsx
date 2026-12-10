import { useState, useEffect } from "react"

type Space = {
    id: number
    name: string
    description: string | null
    capacity: number
}

function SpaceBookingPage() {
    const [space, setSpace] = useState('')
    const [date, setDate] = useState('')
    const [startTime, setStartTime] = useState('')
    const [endTime, setEndTime] = useState('')

    const [spaces, setSpaces] = useState<Space[]>([])
    const [loading, setLoading] = useState(true)
    const [spaceError, setSpaceError] = useState('')
    const [bookingError, setBookingError] = useState('')
    const [message, setMessage] = useState('')

    useEffect(() => {
        async function fetchSpaces() {
            try {
                const response = await fetch(
                    `${import.meta.env.VITE_API_URL}/bookings/spaces`
                )

                if (!response.ok) {
                    throw new Error('Could not fetch spaces')
                }

                const data: Space[] = await response.json()
                setSpaces(data)
            }
            catch (err) {
                setSpaceError('Could not load available spaces')
            }
            finally {
                setLoading(false)
            }
        }
        fetchSpaces()
    }, [])

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()

        setMessage('')
        setBookingError('')

        if (!space || !date || !startTime || !endTime) {
            setBookingError('Please complete all fields')
            return
        }

        const start = new Date(`${date}T${startTime}:00`)
        const end = new Date(`${date}T${endTime}:00`)

        if (end <= start) {
            setBookingError('End time must be after start time')
            return
        }

        const token = localStorage.getItem('token')

        if (!token) {
            setBookingError('Please log in to book a space')
            return
        }

        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/bookings`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        spaceId: Number(space),
                        startTime: start.toISOString(),
                        endTime: end.toISOString(),
                    })
                }
            )
            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message || 'Could not create booking')
            }
            setMessage('Space booked successfully!')
            setDate('')
            setStartTime('')
            setEndTime('')
            setSpace('')
        }
        catch (err) {
            setBookingError(
                err instanceof Error ? err.message : 'Something went wrong'
            )
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-[#171923] px-6 py-12 text-center text-gray-400">
                Loading available spaces...
            </div>
        )
    }

    if (spaceError) {
        return (
            <div className="min-h-screen bg-[#171923] px-6 py-12 text-center text-red-400">
                {spaceError}
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#171923] px-6 py-12">
            <div className="mx-auto max-w-2xl">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-white">
                        Space <span className="text-purple-400">Booking</span>
                    </h1>
                    <p className="mt-2 text-gray-400">
                        Choose a space and select your preferred booking time.
                    </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#1e2030] p-8 shadow-xl">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-300">
                                Select Space
                            </label>
                            <select
                                value={space}
                                onChange={(event) => setSpace(event.target.value)}
                                required
                                className="w-full rounded-lg border border-white/10 bg-[#171923] px-4 py-3 text-white outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                            >
                                <option value="">Select a space</option>

                                {spaces.map((item) => (
                                    <option key={item.id} value={item.id}>
                                        {item.name} (Capacity: {item.capacity})
                                    </option>
                                ))}
                            </select>
                        </div>

                        {space && (
                            <div className="rounded-lg border border-purple-500/20 bg-purple-500/10 p-4">
                                <p className="font-medium text-purple-300">
                                    {spaces.find((item) => item.id === Number(space))?.name}
                                </p>
                                <p className="mt-1 text-sm text-gray-400">
                                    Capacity: {spaces.find((item) => item.id === Number(space))?.capacity} people
                                </p>
                            </div>
                        )}

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-300">
                                Booking Date
                            </label>
                            <input
                                type="date"
                                value={date}
                                onChange={(event) => setDate(event.target.value)}
                                required
                                className="w-full rounded-lg border border-white/10 bg-[#171923] px-4 py-3 text-white outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                            />
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-300">
                                    Start Time
                                </label>
                                <input
                                    type="time"
                                    value={startTime}
                                    onChange={(event) => setStartTime(event.target.value)}
                                    required
                                    className="w-full rounded-lg border border-white/10 bg-[#171923] px-4 py-3 text-white outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-300">
                                    End Time
                                </label>
                                <input
                                    type="time"
                                    value={endTime}
                                    onChange={(event) => setEndTime(event.target.value)}
                                    required
                                    className="w-full rounded-lg border border-white/10 bg-[#171923] px-4 py-3 text-white outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
                                />
                            </div>
                        </div>

                        {message && (
                            <p className="rounded-lg border border-green-500/20 bg-green-500/10 p-3 text-sm text-green-400">
                                {message}
                            </p>
                        )}

                        {bookingError && (
                            <p className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                                {bookingError}
                            </p>
                        )}

                        <button
                            type="submit"
                            className="w-full rounded-lg bg-purple-600 px-4 py-3 font-semibold text-white transition hover:bg-purple-500"
                        >
                            Book Space
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default SpaceBookingPage