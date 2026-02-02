import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Layout from './Layout/Layout.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { NotePage } from './Pages/NotePage.jsx'
import { Admin } from './Pages/admin/Admin.jsx'
import { EventsProvider } from './Context/EventsContext.jsx'
import Profile from './Components/User/Profile.jsx'
import User from './Components/User/User.jsx'
import Login from './Components/User/Login.jsx'
import Register from './Components/User/Register.jsx'

createRoot(document.getElementById('root')).render(
  <EventsProvider>
 <BrowserRouter>
  <Routes>
    <Route path="/" element={<Layout />} >
      <Route path="/" element={<App />} />
      <Route path="/events/:id" element={<NotePage />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/profile" element={<Profile/>} />
      <Route path="/user/:id" element={<User/>} />
    </Route>
  </Routes>
      <Routes>
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
      </Routes>
  </BrowserRouter>
   </EventsProvider>
)
