
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter, Route, Routes } from 'react-router'
import About from './pages/About.tsx'
import Login from './pages/Login.tsx'
import Services from './pages/Services.tsx'
import Signup from './pages/Signup.tsx'
import RootLayout from './pages/RootLayout.tsx'
import Userlayout from './pages/user/Userlayout.tsx'
import Userhome from './pages/user/Userhome.tsx'
import UserProfile from './pages/user/UserProfile.tsx'
import OAuth2Failure from './pages/OAuth2Failture.tsx'
import OAuth2Success from './pages/OAuth2Success.tsx'


createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<RootLayout/>}>
          <Route index element={<App />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/services" element={<Services />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/user/*" element={<Userlayout/>}/>
          <Route path="/dashboard" element={<Userlayout/>} >
            <Route index element={<Userhome/>} />
            <Route path="profile" element={<UserProfile/>} />
            //all routes should be protected
          </Route>
          <Route path='auth/success' element={<OAuth2Success />} />
          <Route path='auth/failure' element={<OAuth2Failure />} />
      </Route> 
    </Routes>
  </BrowserRouter>
)
