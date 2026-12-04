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
            catch (err) {setError('Could not load book details')}
            finally {setLoading(false)}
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
                    body: JSON.stringify({bookId: book?.id}),
                }
            )

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.message || 'Could not submit borrow request')
            }

            setBorrowMessage('Your borrow request was submitted successfully')
        }
        catch (err) {
            err instanceof Error ? err.message: 'Something went worong'
        }

        finally {
            setBorrowing(false)
        }
    }

    if (loading) {
        return <p>Loading book details...</p>
    }

    if (error) {return <p>{error}</p>}

    if (!book) {return <p>Book not found!</p>}

    return (
        <div>
            <h1>{book.title}</h1>
            <p>Author: {book.author}</p>
            <p>ISBN: {book.isbn}</p>
            <p>Total Copies: {book.totalCopies}</p>

            <button onClick={handleBorrow} disabled={borrowing}>
                {borrowing ? 'Submitting...' : 'Borrow Book'}
            </button>

            {borrowMessage && <p>{borrowMessage}</p>}
            {borrowError && <p>{borrowError}</p>}
        </div>
    )
}

export default BookDetail