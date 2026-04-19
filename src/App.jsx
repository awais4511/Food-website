import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from '../src/component/Navbar/Navbar'
import Home from '../src/pages/Home'
import Menu from '../src/pages/Menu'
import About from '../src/pages/About'
import Contact from '../src/pages/Contact'
import BookTable from '../src/pages/BookTable.jsx'
import Footer from './component/Footer/Footer.jsx'
import SideBar from './component/SideBar/Sidebar.jsx'


function App() {
  

  return (
    <>
<BrowserRouter>
<Navbar/>
<SideBar/>
<Routes>
<Route path='/' element={<Home/>}/>
<Route path='/menu' element={<Menu/>}/>
<Route path='/about' element={<About/>}/>
<Route path='/contact' element={<Contact/>}/>
<Route path='/booktable' element={<BookTable/>}/>
</Routes>
<Footer/>
</BrowserRouter>
    </>
  )
}

export default App
