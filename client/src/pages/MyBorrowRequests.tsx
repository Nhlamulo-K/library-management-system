import { useEffect, useState } from "react";

type BorrowRequest = {
    id: number
    requestDate: string
    dueDate: string
    returnDate: string | null
    status: string
    fineAmount: number
    book: {
        title: string
        author: string
    }
}

function MyBorrowRequests() {
    const [requests, setRequests] = useState<BorrowRequest[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        async function fetchRequests() {
            try {
                const token = localStorage.getItem('token')

                const response = await fetch (
                    `${import.meta.env.VITE_API_URL}/borrow-requests/my`,
                    {headers: {Authorization: `Bearer ${token}`}}
                )

                if (!response.ok) {
                    throw new Error('Could not fetch borrow requests')
                }

                const data: BorrowRequest[] = await response.json()
                setRequests(data)
            }
            catch (err) {
                setError('Could not load your borrow requests')
            }
            finally {
                setLoading(false)
            }
        }
        fetchRequests()
    }, [])

    if (loading) {
        return <p>Loading your borrow requests...</p>
    }

    if (error) {
        return <p>{error}</p>
    }

    if (requests.length === 0) {
        return <p>You have no borrow requests yet.</p>
    }

    return (
        <div>
            <h1>My Borrow Requests</h1>

            {requests.map((request) => (
                <div key={request.id}>
                    <h3>{request.book.title}</h3>
                    <p>Author: {request.book.author}</p>
                    <p>Request Date: {new Date(request.requestDate).toLocaleDateString()}</p>
                    <p>Due Date: {new Date(request.dueDate).toLocaleDateString()}</p>
                    <p>Status: {request.status}</p>
                    <p>Fine: R{request.fineAmount.toFixed(2)}</p>
                </div>
            ))}
        </div>
    )
}

export default MyBorrowRequests
