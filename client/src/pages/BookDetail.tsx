import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

type Book = {
    id: number
    title: string
    author: string
    isbn: string
    totalCopies: number
    genreId: number
}

function BookDetail() {
    const {id} = useParams()

    const [book, setBook] = useState<Book | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [borrowing, setBorrowing] = useState(false)
    const [borrowMessage, setBorrowMessage] = useState('')
    const [borrowError, setBorrowError] = useState('')

    useEffect(() => {
        async function fetchBook() {
            try {
                setLoading(true)
                setError('')

                const response = await fetch(
                    `${import.meta.env.VITE_API_URL}/books/${id}`
                )

                if (!response.ok) {
                    throw new Error('Book not found')
                }

                const data: Book = await response.json()
                setBook(data)
            }
            catch (err) {
                setError('Could not load book details')
            }
            finally {
                setLoading(false)
            }
        }
        fetchBook()
    }, [id])

    async function handleBorrow() {
        setBorrowing(true)
        setBorrowMessage('')
        setBorrowError('')

        const token = localStorage.getItem('token')

        if (!token) {
            setBorrowError('Please log in to borrow a book.')
            setBorrowing(false)
            return
        }

        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/borrow-requests`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({ bookId: book?.id }),
                }
            )

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message || 'Could not submit borrow request')
            }

            setBorrowMessage('Your borrow request was submitted successfully')
        }
        catch (err) {
            setBorrowError(
                err instanceof Error ? err.message : 'Something went wrong'
            )
        }
        finally {
            setBorrowing(false)
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-[#171923] px-6 py-16 text-center text-purple-400">
                Loading book details...
            </div>
        )
    }

    if (error) {
        return (
            <div className="min-h-screen bg-[#171923] px-6 py-16 text-center text-red-400">
                {error}
            </div>
        )
    }

    if (!book) {
        return (
            <div className="min-h-screen bg-[#171923] px-6 py-16 text-center text-gray-300">
                Book not found!
            </div>
        )
    }

    return (
        <main className="min-h-screen bg-[#171923] px-6 py-16 text-gray-100">
            <div className="mx-auto max-w-3xl">

                <div className="mb-8">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-purple-400">
                        Library Catalogue
                    </p>

                    <h1 className="text-3xl font-bold leading-tight text-white md:text-4xl">
                        {book.title}
                    </h1>

                    <p className="mt-3 text-lg text-gray-400">
                        By {book.author}
                    </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#202333] p-6 shadow-xl md:p-8">

                    <h2 className="mb-6 text-xl font-semibold text-white">
                        Book Information
                    </h2>

                    <div className="space-y-5">
                        <div className="border-b border-white/10 pb-4">
                            <p className="mb-1 text-sm text-gray-500">Title</p>
                            <p className="font-medium text-white">{book.title}</p>
                        </div>

                        <div className="border-b border-white/10 pb-4">
                            <p className="mb-1 text-sm text-gray-500">Author</p>
                            <p className="font-medium text-white">{book.author}</p>
                        </div>

                        <div className="border-b border-white/10 pb-4">
                            <p className="mb-1 text-sm text-gray-500">ISBN</p>
                            <p className="break-all font-medium text-white">{book.isbn}</p>
                        </div>

                        <div className="pb-2">
                            <p className="mb-1 text-sm text-gray-500">Total Copies</p>
                            <p className="font-medium text-white">{book.totalCopies}</p>
                        </div>
                    </div>

                    <div className="mt-8 border-t border-white/10 pt-6">
                        <button
                            onClick={handleBorrow}
                            disabled={borrowing}
                            className="w-full rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                        >
                            {borrowing ? 'Submitting...' : 'Borrow Book'}
                        </button>

                        {borrowMessage && (
                            <p className="mt-4 rounded-lg border border-green-500/20 bg-green-500/10 p-3 text-sm text-green-400">
                                {borrowMessage}
                            </p>
                        )}

                        {borrowError && (
                            <p className="mt-4 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                                {borrowError}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </main>
    )
}

export default BookDetail