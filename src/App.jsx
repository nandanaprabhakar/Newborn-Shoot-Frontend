import { Route, Routes } from 'react-router-dom'
import './App.css'
import LandingPage from './User/pages/LandingPage'
import PageNotFound from './User/pages/PageNotFound'
import Gallery from './User/pages/Gallery'
import Booking from './User/pages/Booking'
import Blog from './User/pages/Blog'
import Blogs from './User/pages/Blogs'
import Contact from './User/pages/Contact'
import FamilyBlog from './User/pages/FamilyBlog'
import MaternityBlog from './User/pages/MaternityBlog'
import Auth from './User/pages/Auth'

function App() {
 
  return (
    <>
     <Routes>
      <Route path='/' element={<LandingPage/>}/>
      <Route path='/r' element={<Auth register/>}/>
      <Route path='/l' element={<Auth/>}/>
      <Route path='/g' element={<Gallery/>}/>
      <Route path='/b' element={<Booking/>}/>
      <Route path='/bl' element={<Blog/>}/>
      <Route path='/blg' element={<Blogs/>}/>
      <Route path='/fblg' element={<FamilyBlog/>}/>
      <Route path='/mblg' element={<MaternityBlog/>}/>
      <Route path='/c' element={<Contact/>}/>
      <Route path='*' element={<PageNotFound/>}/>
     </Routes>
    </>
  )
}

export default App
