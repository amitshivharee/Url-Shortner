import React, { useState } from 'react'
import UrlForm from './components/UrlForm.jsx'
import shortUrl from '../../backend/src/models/shorturl.model.js'
import HomePage from './pages/HomePage.jsx'
import LoginForm from './components/LoginForm.jsx'
import AuthPage from './pages/AuthPage.jsx'
import RegisterForm from './components/RegisterForm.jsx'
import { Outlet } from '@tanstack/react-router'
import Navbar from './pages/NavBar.jsx'

const RootLayout = () => {
  return (
    <>
      <Navbar/>
    {/* yaha outlet dete tanstack ka na ki react router dom ka  */}
       <Outlet/>                
    </>
  )
}

export default RootLayout;
