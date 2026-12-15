import './App.css'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import BookDetail from './pages/BookDetail'
import { ReadingListProvider } from './context/ReadingListContext'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import SpaceBookingPage from './pages/SpaceBookingPage'
import MyBorrowRequests from './pages/MyBorrowRequests'
import LibrarianRegisterPage from './pages/LibrarianRegisterPage'
import MyBookings from './pages/MyBookings'
import AllBorrowRequests from './pages/AllBorrowRequests'
import AllBookings from './pages/AllBookings'

function App() {
  return (
    <ReadingListProvider>
      <Routes>
        <Route path="/" element={<><Navbar /> <HomePage/> </>} />
        <Route path="/books/:id" element={<><Navbar /> <BookDetail /> </>} />
        <Route path="/my-borrow-requests" element={<ProtectedRoute> <> <Navbar /> <MyBorrowRequests /> </> </ProtectedRoute>} />
        <Route path="/my-bookings" element={<ProtectedRoute> <> <Navbar /> <MyBookings/> </> </ProtectedRoute>} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/librarian-register" element={<LibrarianRegisterPage />} />
        <Route path="/space-booking" element={<ProtectedRoute><><Navbar /> <SpaceBookingPage/> </> </ProtectedRoute>} />
        <Route path="/all-borrow-requests" element={<ProtectedRoute requiredRole="LIBRARIAN"> <> <Navbar /> <AllBorrowRequests /> </> </ProtectedRoute>}/>
        <Route path="/all-bookings" element={<ProtectedRoute requiredRole="LIBRARIAN"> <> <Navbar /> <AllBookings /> </> </ProtectedRoute>}/>
      </Routes>
    </ReadingListProvider>
  )
}

export default App
