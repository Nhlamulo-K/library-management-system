import { useEffect, useState } from "react";
import BookCard from "./BookCard";

type Book = {
    id: number
    title: string
    author: string
    isbn: string
}

type BookGridProps = {
    search: string
    genreId: string
}

function BookGrid({search, genreId}: BookGridProps) {
    const [books, setBooks] = useState<Book[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [page, setPage] = useState(1)

    useEffect(() => {
        async function fetchBooks() {
            try {
                setLoading(true)
                setError('')

                const params = new URLSearchParams()
                params.append('page', page.toString())
                params.append('limit', '10')

                if (search) {
                    params.append('search', search)
                }

                if (genreId) {
                    params.append('genreId', genreId)
                }

                const response = await fetch(
                    `${import.meta.env.VITE_API_URL}/books?${params.toString()}`
                )

                if (!response.ok) {
                    throw new Error('Failed to fetch books')
                }

                const data: Book[] = await response.json()
                setBooks(data)
            }
            catch (err) {
                setError('Could not load books. Please try again')
            }
            finally {
                setLoading(false)
            }
        }
        fetchBooks()
    }, [search, genreId, page])

    useEffect(() => {
        setPage(1)
    }, [search, genreId])

    if (loading) {
        return (
            <div className="rounded-xl border border-white/10 bg-[#202333] p-10 text-center">
                <p className="text-purple-400">Loading books...</p>
            </div>
        )
    }

    if (error) {
        return (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-6 text-center">
                <p className="text-red-400">{error}</p>
            </div>
        )
    }

    if (books.length === 0) {
        return (
            <div className="rounded-xl border border-white/10 bg-[#202333] p-10 text-center">
                <p className="mb-2 text-2xl">📚</p>
                <p className="font-semibold text-white">No books found</p>
                <p className="mt-1 text-sm text-gray-400">
                    Try another search or select a different genre.
                </p>
            </div>
        )
    }

    return (
        <div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {books.map((book) => (
                    <BookCard key={book.id} book={book} />
                ))}
            </div>

            <div className="mt-10 flex items-center justify-center gap-6">
                <button
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                    className="rounded-lg border border-white/10 bg-[#202333] px-5 py-2.5 text-sm font-semibold text-gray-200 transition hover:border-purple-400 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                    Previous
                </button>

                <span className="text-sm font-medium text-gray-300">
                    Page <span className="text-purple-400">{page}</span>
                </span>

                <button
                    onClick={() => setPage(page + 1)}
                    disabled={books.length < 10}
                    className="rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    Next
                </button>
            </div>
        </div>
    )
}

export default BookGrid