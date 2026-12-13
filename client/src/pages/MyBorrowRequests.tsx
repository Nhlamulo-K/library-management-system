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

    const [cancellingId, setCancellingId] = useState<number | null>(null)
    const [actionError, setActionError] = useState('')

    useEffect(() => {
        async function fetchRequests() {
            try {
                const token = localStorage.getItem('token')

                const response = await fetch(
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

    async function handleCancel(id: number) {
        if (!window.confirm('Are you sure you want to cancel this borrow reequest?')) {
            return
        }

        try {
            setCancellingId(id)
            setActionError('')

            const token = localStorage.getItem('token')

            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/borrow-requests/${id}/cancel`,
                {
                    method: 'PATCH',
                    headers: {Authorization: `Bearer ${token}`},
                }
            )

            if (!response.ok) {
                throw new Error('Could not cancel borrow request')
            }

            setRequests( previous =>
                previous.map(request =>
                    request.id === id
                        ? {...request, status: 'CANCELLED'}
                        : request
                )
            )
        }
        catch {
            setActionError('Could not cancel the borrow request. Please try again.')
        }
        finally {
            setCancellingId(null)
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-[#171923] px-6 py-12 text-center text-gray-400">
                Loading your borrow requests...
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

    if (requests.length === 0) {
        return (
            <div className="min-h-screen bg-[#171923] px-6 py-12">
                <div className="mx-auto max-w-7xl text-center">
                    <h1 className="mb-4 text-3xl font-bold text-white">
                        My Borrow Requests
                    </h1>
                    <p className="rounded-xl border border-white/10 bg-[#1e2030] p-8 text-gray-400">
                        You have no borrow requests yet.
                    </p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#171923] px-6 py-12">
            <div className="mx-auto max-w-7xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white">
                        My Borrow Requests
                    </h1>
                    <p className="mt-2 text-gray-400">
                        Keep track of your borrowed books and their due dates.
                    </p>
                    {actionError &&(<p className="mt-3 text-sm text-red-400">{actionError}</p>)}
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {requests.map((request) => (
                        <div
                            key={request.id}
                            className="rounded-xl border border-white/10 bg-[#1e2030] p-6 shadow-lg transition hover:border-purple-500/40"
                        >
                            <div className="mb-5 flex items-start justify-between gap-3">
                                <div>
                                    <h3 className="text-xl font-semibold text-white">
                                        {request.book.title}
                                    </h3>
                                    <p className="mt-1 text-sm text-gray-400">
                                        By {request.book.author}
                                    </p>
                                </div>

                                <span className="shrink-0 rounded-full bg-purple-500/15 px-3 py-1 text-xs font-semibold text-purple-400">
                                    {request.status}
                                </span>
                            </div>

                            <div className="space-y-3 border-t border-white/10 pt-4 text-sm">
                                <div className="flex justify-between gap-4">
                                    <span className="text-gray-400">Request Date</span>
                                    <span className="text-gray-200">
                                        {new Date(request.requestDate).toLocaleDateString()}
                                    </span>
                                </div>

                                <div className="flex justify-between gap-4">
                                    <span className="text-gray-400">Due Date</span>
                                    <span className="text-gray-200">
                                        {new Date(request.dueDate).toLocaleDateString()}
                                    </span>
                                </div>

                                {request.returnDate && (
                                    <div className="flex justify-between gap-4">
                                        <span className="text-gray-400">Return Date</span>
                                        <span className="text-gray-200">
                                            {new Date(request.returnDate).toLocaleDateString()}
                                        </span>
                                    </div>
                                )}

                                <div className="flex justify-between gap-4 border-t border-white/10 pt-3">
                                    <span className="text-gray-400">Fine</span>
                                    <span className="font-semibold text-purple-400">
                                        R{request.fineAmount.toFixed(2)}
                                    </span>
                                </div>

                                {request.status === 'PENDING' && (
                                    <button
                                        onClick={() => handleCancel(request.id)}
                                        disabled={cancellingId === request.id}
                                        className="mt-5 w-full rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-300 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        {cancellingId === request.id ? 'Cancelling...' : 'Cancel Request'}
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default MyBorrowRequests
