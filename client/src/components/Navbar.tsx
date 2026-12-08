import { useReadingList } from "../context/ReadingListContext"
import { Link } from "react-router-dom"

function Navbar() {
    const {readingList} = useReadingList()
    return (
        <nav>
            <h2>Library Management System</h2>

            <p>Reading List: {readingList.length} books</p>

            <div>
                <Link to="/">Home</Link>
                {' | '}
                <Link to="/login">Login</Link>
                {' | '}
                <Link to="/register">Register</Link>
                {' | '}
                <Link to="/space-booking">Space Booking</Link>
                {' | '}
                <Link to="/my-borrow-requests">My Borrow Request</Link>
                {' | '}
                <Link to="/my-bookings">My Bookings</Link>
            </div>
        </nav>
    )
}

export default Navbar