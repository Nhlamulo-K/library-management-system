import { useState, useEffect } from "react"
import BookGrid from "../components/BookGrid"
import SearchBar from "../components/SearchBar"

type Genre = {
    id: number
    name: string
}

function HomePage() {
    const [search, setSearch] = useState('')
    const [genreId, setGenreId] = useState('')
    const [genres, setGenres] = useState<Genre[]>([])

    useEffect(() => {
        async function fetchGenres() {
            try {
                const response = await fetch(
                    `${import.meta.env.VITE_API_URL}/genres`
                )

                if (!response.ok) {
                    throw new Error('Failed to fetch genres')
                }

                const data: Genre[] = await response.json()
                setGenres(data)
            }
            catch (error) {
                console.error('Could not load genres:', error)
            }
        }
        fetchGenres()
    }, [])

    return (
        <main className="min-h-screen bg-[#171923] px-6 py-12 text-gray-100">
            <div className="mx-auto max-w-7xl">

                <section className="mb-12 text-center">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-purple-400">
                        Your next chapter starts here
                    </p>

                    <h1 className="mb-4 text-4xl font-bold tracking-tight text-white md:text-5xl">
                        Discover Your Next <span className="text-purple-400">Read</span>
                    </h1>

                    <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-400">
                        Explore our library collection, discover new stories
                        and find books worth reading.
                    </p>
                </section>

                <section className="mb-10 rounded-2xl border border-white/10 bg-[#202333] p-6 shadow-xl">
                    <div className="mb-5">
                        <h2 className="mb-1 text-lg font-semibold text-white">
                            Find a book
                        </h2>
                        <p className="text-sm text-gray-400">
                            Search by title or author, or browse by genre.
                        </p>
                    </div>

                    <div className="flex flex-col gap-4 md:flex-row">
                        <div className="flex-1">
                            <SearchBar onSearch={setSearch} />
                        </div>

                        <select
                            value={genreId}
                            onChange={(event) => setGenreId(event.target.value)}
                            className="w-full rounded-lg border border-white/10 bg-[#171923] px-4 py-3 text-gray-200 outline-none transition focus:border-purple-400 md:w-56"
                        >
                            <option value="">All Genres</option>

                            {genres.map((genre) => (
                                <option key={genre.id} value={genre.id}>
                                    {genre.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </section>

                <section>
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-white">
                            Browse Collection
                        </h2>
                        <p className="mt-1 text-sm text-gray-400">
                            Explore the books available in our library.
                        </p>
                    </div>

                    <BookGrid search={search} genreId={genreId} />
                </section>

            </div>
        </main>
    )
}

export default HomePage