import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Trending from '../components/Trending'
import Popular from '../components/Popular'
import Movies from '../components/Movies'
import Tvserial from '../components/Tvserial'
import Header from '../components/Header'
import Singlecard from '../components/Singlecard'
import Toprated from '../components/Toprated'
import Dropdown from '../components/Dropdown'
import AuthForm from '../components/AuthForm'
import Bookform from '../components/Bookform'


function Routing() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Header/>} />
        <Route path="/trending" element={<Trending/>} />
        <Route path="/details/:id" element={<Singlecard/>} />
        <Route path="/popular" element={<Popular/>} />
        <Route path="/details/:id" element={<Singlecard/>} />
        <Route path="/movies" element={<Movies/>} />
        <Route path="/details/:id" element={<Movies/>} />
        <Route path="/tvserial" element={<Tvserial/>} />
        <Route path="/details/:id" element={<Singlecard/>} />
        <Route path="/toprated" element={<Toprated/>} />
        <Route path="/details/:id" element={<Singlecard/>} />
        <Route path="/details/:id" element={<Singlecard/>} />
        <Route path="/setting" element={<AuthForm/>} />
      </Routes>
    </div>
  )
}

export default Routing
