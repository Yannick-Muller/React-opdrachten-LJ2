import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router'
import Navigation from './Pages/Navigation'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/contact'
import NoPage from './Pages/NoPage'



function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Navigation />}>
          <Route index element={<Home />}/>
          <Route path='About' element={<About />}/>
          <Route path='Contact' element={<Contact />}/>
          <Route path='*' element={<NoPage />}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
