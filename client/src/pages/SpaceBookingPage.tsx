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

    if (loading) {return <p>Loading available spaces...</p>}
    
    if (spaceError) {return <p>{spaceError}</p>}

    async function handleSubmit(event:React.FormEvent<HTMLFormElement>) {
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
        }

        try{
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
            setBookingError(err instanceof Error ? err.message: 'Something went wrong')
        }
    }

    return (
        <div>
            <h1>Space Booking</h1>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Space</label>
                    <select value={space} onChange={(event) => setSpace(event.target.value)}>
                        <option value="">Select a space</option>
                        
                        {spaces.map((item) => (
                            <option key={item.id} value={item.id}>
                                {item.name} (Capacity: {item.capacity})
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label>Date</label>
                    <input
                        type="date"
                        value={date}
                        onChange={(event) => setDate(event.target.value)}
                    />
                </div>

                <div>
                    <label>Start Time</label>
                    <input
                        type="time"
                        value={startTime}
                        onChange={(event) => setStartTime(event.target.value)}
                    />
                </div>

                <div>
                    <label>End Time</label>
                    <input
                        type="time"
                        value={endTime}
                        onChange={(event) => setEndTime(event.target.value)}
                    />
                </div>

                <button type="submit">Book Space</button>
            </form>

            {message && <p>{message}</p>}
            {bookingError && <p>{bookingError}</p>}
        </div>
    )
}

export default SpaceBookingPage