import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Book from './pages/Book'
import Contact from './pages/Contact'
import Auth from './pages/Auth'
import Profile from './pages/Profile'
import ViewSingleBook from './pages/ViewSingleBook'
import { ToastContainer, Bounce, toast } from 'react-toastify'
import AdminBooks from './admin/pages/AdminBooks'
import AdminDashboard from './admin/pages/AdminDashboard'
import AdminSettings from './admin/pages/AdminSettings'
import paymentSuccess from './components/paymentSuccess'
import PaymentSuccess from './components/paymentSuccess'
import PaymentFailure from './components/paymentFailure'




const App = () => {
  return (
    
    <>
    <Routes>

      <Route path='/' element={<Home/>}/>
      <Route path='/books' element={<Book/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/login' element={<Auth/>}/>
      <Route path='/profile' element={<Profile/>}/>
      <Route path='/register' element={<Auth isFromRegister={true}/>}/>
      <Route path='/books/:id/viewbook' element={<ViewSingleBook/>}/>
      <Route path='/admin-books' element={<AdminBooks/>}/>
      <Route path='/admin' element={<AdminDashboard/>}/>
      <Route path='admin-settings' element={<AdminSettings/>}/>

      <Route path='/payment-success' element={<PaymentSuccess/>}/>
      <Route path='/payment-failure' element={<PaymentFailure/>}/>



    </Routes>

    <ToastContainer
position="top-right"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="colored"
transition={Bounce}
/>
    </>
  )
}

export default App