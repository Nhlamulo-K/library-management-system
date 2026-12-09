import { Link } from "react-router-dom"
import { useReadingList } from "../context/ReadingListContext"

type BookCardProps = {
    book: {
        id: number
        title: string
        author: string
        isbn: string
    }
}

function BookCard({book}: BookCardProps) {
    const {readingList, dispatch} = useReadingList()

    const isInReadingList = readingList.some(
        (item) => item.id === book.id
    )

    return (
        <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#202333] p-6 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-purple-400/50 hover:shadow-purple-500/10">

            <div>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-500/15 text-2xl">
                    📖
                </div>

                <h2 className="mb-3 text-lg font-bold text-white">
                    {book.title}
                </h2>

                <p className="mb-2 text-sm text-gray-300">
                    <span className="text-gray-500">Author:</span> {book.author}
                </p>

                <p className="mb-6 break-all text-xs text-gray-400">
                    <span className="text-gray-500">ISBN:</span> {book.isbn}
                </p>
            </div>

            <div className="flex flex-col gap-3">
                <Link
                    to={`/books/${book.id}`}
                    className="rounded-lg bg-purple-600 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-purple-500"
                >
                    View Details
                </Link>

                <button
                    onClick={() => {
                        if (isInReadingList) {
                            dispatch({
                                type: 'REMOVE_BOOK',
                                payload: book.id
                            })
                        }
                        else {
                            dispatch({
                                type: 'ADD_BOOK',
                                payload: book
                            })
                        }
                    }}
                    className={`rounded-lg border px-4 py-2.5 text-sm font-semibold transition ${
                        isInReadingList
                            ? "border-purple-400/40 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20"
                            : "border-white/10 bg-[#292d40] text-gray-200 hover:border-purple-400/50 hover:text-white"
                    }`}
                >
                    {isInReadingList ? 'Remove from Reading List' : 'Add to Reading List'}
                </button>
            </div>
        </div>
    )
}

export default BookCard