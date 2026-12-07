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

function MyBookings () {
    const [bookings, setBookings] = useState<Booking[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [message, setMessage] = useState('')

    useEffect(() => {
        async function fetchBookings() {
            try{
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

    if (loading) {return <p>Loading your bookings...</p>}

    if (error) {return <p>{error}</p>}

    if (bookings.length === 0) {return <p>You have no bookings yet.</p>}

    return (
        <div>
            <h1>My Bookings</h1>

            {bookings.map((booking) => (
                <div key={booking.id}>
                    <h3>{booking.space.name}</h3>
                    <p>Capacity: {booking.space.capacity}</p>
                    <p>Date: {new Date(booking.startTime).toLocaleDateString()}</p>
                    <p>
                        Time: {new Date(booking.startTime).toLocaleDateString()} -
                        {' '}
                        {new Date(booking.endTime).toLocaleDateString()}
                    </p>
                    <p>Status: {booking.status}</p>
                </div>
            ))}
        </div>
    )
}

export default MyBookings