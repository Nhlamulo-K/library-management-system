import { useEffect, useState } from "react"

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
    user: {
        id: number
        username: string
        role: string
    }
}

function AllBorrowRequests() {
    const [requests, setRequests] = useState<BorrowRequest[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        async function fetchRequests() {
            try{
                const token = localStorage.getItem('token')

                const response = await fetch(
                    `${import.meta.env.VITE_API_URL}/borrow-requests`,
                    {headers: {Authorization: `Bearer ${token}`}}
                )

                if (!response.ok) {throw new Error('Could not fetch borrow requests')}

                const data: BorrowRequest[] = await response.json()
                setRequests(data)
            }
            catch {
                setError('Could not load borrow requests')
            }
            finally{setLoading(false)}
        }
        fetchRequests()
    }, [])

    if (loading) {
        return <div className="min-h-screen bg-[#171923] p-12 text-center text-gray-400">
            Loading borrow requests...
        </div>
    }

    if (error) {
        return <div className="min-h-screen bg-[#171923] p-12 text-center text-red-400">
            {error}
        </div>
    }

    return (
        <div className="min-h-screen bg-[#171923] px-6 py-12">
            <div className="mx-auto max-w-7xl">
                <h1 className="mb-2 text-3xl font-bold text-white">
                    All Borrow Requests
                </h1>

                <p className="mb-8 text-gray-400">
                    View and manage borrow requests from all users.
                </p>

                {requests.length === 0 ? (
                    <p className="rounded-xl border border-white/10 bg-[#1e2030] p-8 text-center text-gray-400">
                        There are no borrow requests yet.
                    </p>
                ) : (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {requests.map((request) => (
                            <div
                                key={request.id}
                                className="rounded-xl border border-white/10 bg-[#1e2030] p-6 shadow-lg"
                            >
                                <h2 className="text-xl font-semibold text-white">
                                    {request.book.title}
                                </h2>

                                <p className="mt-1 text-sm text-gray-400">
                                    By {request.book.author}
                                </p>

                                <div className="mt-4 space-y-3 border-t border-white/10 pt-4 text-sm">
                                    <p className="text-gray-300">
                                        Requested by: <span className="font-semibold text-purple-400">{request.user.username}</span>
                                    </p>

                                    <p className="text-gray-300">
                                        Role: {request.user.role}
                                    </p>

                                    <p className="text-gray-400">
                                        Request Date: {new Date(request.requestDate).toLocaleDateString()}
                                    </p>

                                    <p className="text-gray-400">
                                        Due Date: {new Date(request.dueDate).toLocaleDateString()}
                                    </p>

                                    <p className="text-gray-400">
                                        Status: <span className="font-semibold text-purple-400">{request.status}</span>
                                    </p>

                                    <p className="text-gray-400">
                                        Fine: R{request.fineAmount.toFixed(2)}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default AllBorrowRequests