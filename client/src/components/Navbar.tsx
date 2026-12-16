import { useReadingList } from "../context/ReadingListContext"
import { Link, NavLink, useNavigate } from "react-router-dom"

function Navbar() {
    const {readingList} = useReadingList()
    const role = localStorage.getItem('role')
    const token = localStorage.getItem('token')
    const navigate = useNavigate()

    function handleLogout() {
        localStorage.removeItem('token')
        localStorage.removeItem('role')

        navigate('/login')
    }

    const linkStyle = ({isActive}: {isActive: boolean}) =>
        `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            isActive
                ? "bg-purple-500/15 text-purple-400"
                : "text-gray-300 hover:bg-white/5 hover:text-white"
        }`

    return (
        <nav className="border-b border-white/10 bg-[#1e2030] px-6 py-4">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">

                <Link to="/" className="text-xl font-bold text-white">
                    <span className="text-purple-400">Library</span> Management System
                </Link>

                <div className="flex items-center gap-2 rounded-lg bg-purple-500/10 px-3 py-2">
                    <span className="text-sm text-gray-300">Reading List</span>
                    <span className="rounded-full bg-purple-500 px-2 py-0.5 text-xs font-bold text-white">
                        {readingList.length}
                    </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <NavLink to="/" className={linkStyle}>Home</NavLink>
                    <NavLink to="/space-booking" className={linkStyle}>Space Booking</NavLink>
                    <NavLink to="/my-borrow-requests" className={linkStyle}>My Borrow Requests</NavLink>
                    <NavLink to="/my-bookings" className={linkStyle}>My Bookings</NavLink>
                    {token && role === 'LIBRARIAN' && (<NavLink to="/all-borrow-requests" className={linkStyle}>All Borrow Requests</NavLink>)}
                    {token && role === 'LIBRARIAN' && (<NavLink to="/all-bookings" className={linkStyle}>All Bookings</NavLink>)}
                    {token ? (
                        <button
                            onClick={handleLogout}
                            className="rounded-lg px-3 py-2 text-sm font-medium text-red-400 transition-colors hover:bg-red-500/10 hover:text-red-300"
                        >
                            Logout
                        </button>
                    ) : (
                        <>
                            <NavLink to="/login" className={linkStyle}>Login</NavLink>
                            <NavLink to="/register" className={linkStyle}>Register</NavLink>
                        </>
                    )}
                </div>

            </div>
        </nav>
    )
}

export default Navbar